import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { withCityDistrict, distributeCityConditions, aggregateMarkets } from "./forecastAggregate.js";
import { updateConditionValues } from "./forecastConditions.js";

const read = name => JSON.parse(readFileSync(new URL(`../../../public/data/${name}`, import.meta.url), "utf8"));
const config = read("forecast/config.json");
const codes = Object.keys(config.districts);
const bundles = codes.map(code => read(`forecast/${code}.json`));
const cityConfig = withCityDistrict(config);
const baseline = cityConfig.districts.all.months[config.origin_month];

test("city defaults retain all district inputs exactly and use all 16 district histories and forecasts", () => {
  const parts = distributeCityConditions(config, baseline);
  for (const code of codes) assert.deepEqual(parts[code], config.districts[code].months[config.origin_month]);
  const markets = aggregateMarkets(bundles, config, baseline);
  for (const [country, market] of Object.entries(markets)) {
    for (const [index, row] of market.forecasts.entries()) {
      const expected = bundles.reduce((total, bundle) => total + bundle.countries[country].forecasts[index].baseline, 0);
      assert.equal(row.baseline, expected);
      assert.ok(Math.abs(row.predicted - expected) < 1e-6);
      assert.ok(Math.abs(row.importance.reduce((total, feature) => total + feature.importance, 0) - 1) < 1e-10);
    }
    for (const [index, row] of market.history.entries()) {
      assert.equal(row.count, bundles.reduce((total, bundle) => total + bundle.countries[country].history[index].count, 0));
    }
  }
  const home = read("home-forecast.json");
  assert.equal(markets.all.history.at(-1).count, home.origin_actual_count);
  assert.deepEqual(markets.all.forecasts.map(row => row.baseline), home.forecasts.map(row => row.count));
  assert.throws(() => aggregateMarkets(bundles.slice(1), config, baseline));
});

test("city condition allocation conserves integer totals and event constraints", () => {
  const scenarios = [baseline];
  for (const { key } of config.controls) {
    for (const target of [0, 1, baseline[key] + 1, baseline[key] * 3]) scenarios.push(updateConditionValues(baseline, key, target));
  }
  let zero = { ...baseline };
  for (const key of ["mapped_meetings", "mapped_exhibitions", "mapped_performances"]) zero = updateConditionValues(zero, key, 0);
  scenarios.push(zero);
  for (const scenario of scenarios) {
    const parts = Object.values(distributeCityConditions(config, scenario));
    for (const { key } of config.controls) assert.equal(parts.reduce((sum, values) => sum + values[key], 0), scenario[key], key);
    for (const part of parts) {
      assert.ok(Object.values(part).every(value => Number.isInteger(value) && value >= 0));
      assert.ok(part.mapped_event_days >= part.mapped_meetings + part.mapped_exhibitions + part.mapped_performances);
      assert.ok(part.mapped_weekend_days <= part.mapped_event_days);
      assert.ok(part.mapped_large_performances <= part.mapped_performances);
      if (!part.mapped_performances) assert.equal(part.mapped_capacity_days_log, 0);
    }
  }
});
