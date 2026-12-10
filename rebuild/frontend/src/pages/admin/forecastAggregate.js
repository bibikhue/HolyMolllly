import { predictMarkets } from "./forecastPredict.js";

const sum = values => values.reduce((total, value) => total + value, 0);

export function withCityDistrict(config) {
  if (!config) return null;
  const districts = Object.values(config.districts);
  const totals = field => Object.fromEntries(config.controls.map(({ key }) => [key, sum(districts.map(district => field(district)[key]))]));
  return { ...config, districts: { ...config.districts, all: {
    name: "부산 전체",
    months: { [config.origin_month]: totals(district => district.months[config.origin_month]) },
    observed_maxima: totals(district => district.observed_maxima),
  } } };
}

// Integer allocation by existing activity shares, with capacity constraints.
// When a category has no history, use event-count shares, then equal shares.
function allocate(total, weights, capacities = weights.map(() => total)) {
  const result = weights.map(() => 0);
  let remaining = Math.min(Math.max(0, Math.trunc(total)), sum(capacities));
  while (remaining > 0) {
    const eligible = weights.map((_, index) => index).filter(index => result[index] < capacities[index]);
    const weightSum = sum(eligible.map(index => weights[index]));
    const quota = eligible.map(index => ({ index, value: remaining * (weightSum ? weights[index] / weightSum : 1 / eligible.length) }));
    for (const row of quota) {
      const amount = Math.min(Math.floor(row.value), capacities[row.index] - result[row.index]);
      result[row.index] += amount;
      remaining -= amount;
    }
    if (remaining) {
      quota.sort((a, b) => (b.value % 1) - (a.value % 1) || a.index - b.index);
      for (const { index } of quota) {
        if (!remaining) break;
        if (result[index] < capacities[index]) { result[index]++; remaining--; }
      }
    }
  }
  return result;
}

export function distributeCityConditions(config, controls) {
  const codes = Object.keys(config.districts);
  const base = codes.map(code => config.districts[code].months[config.origin_month]);
  const keys = config.controls.map(control => control.key);
  const baseline = Object.fromEntries(keys.map(key => [key, sum(base.map(values => values[key]))]));
  if (keys.every(key => controls[key] === baseline[key])) return Object.fromEntries(codes.map((code, index) => [code, { ...base[index] }]));
  const rows = base.map(() => ({}));
  const eventCount = values => values.mapped_meetings + values.mapped_exhibitions + values.mapped_performances;
  const fallback = base.map(eventCount);
  const weights = (key, eligible = base.map(() => true)) => {
    const values = base.map((row, index) => eligible[index] ? row[key] : 0);
    return sum(values) ? values : fallback.map((value, index) => eligible[index] ? value : 0);
  };
  const put = (key, values) => values.forEach((value, index) => { rows[index][key] = value; });
  for (const key of ["mapped_meetings", "mapped_exhibitions", "mapped_performances"]) put(key, allocate(controls[key], weights(key)));
  const minimumDays = rows.map(eventCount);
  const extras = base.map(row => Math.max(0, row.mapped_event_days - eventCount(row)));
  const extraDays = allocate(controls.mapped_event_days - sum(minimumDays), sum(extras) ? extras : minimumDays);
  put("mapped_event_days", minimumDays.map((value, index) => value + extraDays[index]));
  put("mapped_weekend_days", allocate(controls.mapped_weekend_days, weights("mapped_weekend_days"), rows.map(row => row.mapped_event_days)));
  put("mapped_large_performances", allocate(controls.mapped_large_performances, weights("mapped_large_performances"), rows.map(row => row.mapped_performances)));
  const eligible = rows.map(row => row.mapped_performances > 0);
  put("mapped_capacity_days_log", allocate(controls.mapped_capacity_days_log, weights("mapped_capacity_days_log", eligible), eligible.map(value => value ? controls.mapped_capacity_days_log : 0)));
  return Object.fromEntries(codes.map((code, index) => [code, rows[index]]));
}

export function aggregateMarkets(bundles, config, controls) {
  const scenarios = distributeCityConditions(config, controls);
  if (bundles.length !== Object.keys(config.districts).length || new Set(bundles.map(bundle => bundle.district_code)).size !== bundles.length) throw new Error("Incomplete city model coverage");
  const markets = bundles.map(bundle => predictMarkets(bundle, scenarios[bundle.district_code], config.controls));
  return Object.fromEntries(Object.keys(markets[0]).map(country => {
    const parts = markets.map(part => part[country]);
    return [country, {
      history: parts[0].history.map((row, index) => {
        if (!parts.every(part => part.history[index]?.month === row.month)) throw new Error("Mismatched history months");
        return { month: row.month, count: sum(parts.map(part => part.history[index].count)) };
      }),
      forecasts: parts[0].forecasts.map((row, index) => {
        const forecasts = parts.map(part => part.forecasts[index]);
        if (!forecasts.every(forecast => forecast.month === row.month && forecast.horizon === row.horizon)) throw new Error("Mismatched forecast months");
        const baseline = sum(forecasts.map(forecast => forecast.baseline));
        const importance = new Map();
        forecasts.forEach(forecast => {
          const weight = baseline ? forecast.baseline / baseline : 1 / forecasts.length;
          for (const feature of forecast.importance ?? []) {
            if (!importance.has(feature.feature)) importance.set(feature.feature, { ...feature, importance: 0 });
            importance.get(feature.feature).importance += feature.importance * weight;
          }
        });
        return { month: row.month, horizon: row.horizon, baseline,
          predicted: sum(forecasts.map(forecast => forecast.predicted)),
          importance: [...importance.values()].sort((a, b) => b.importance - a.importance),
        };
      }),
    }];
  }));
}
