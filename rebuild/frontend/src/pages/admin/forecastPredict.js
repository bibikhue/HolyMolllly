// sklearn RandomForestRegressor compares float32 inputs against float64 thresholds.
export function predictForecast(forecast, controls, definitions) {
  const input = definitions.filter(control => control.inference !== false).map(({ key, transform }) => {
    const value = controls[key];
    if (!Number.isFinite(value) || value < 0) throw new Error("Invalid simulation control");
    return Math.fround(transform === "log1p" ? Math.log1p(value) : value);
  });
  const growth = forecast.trees.reduce((sum, tree) => {
    let node = tree;
    while (Array.isArray(node)) node = input[node[0]] <= node[1] ? node[2] : node[3];
    return sum + node;
  }, 0) / forecast.trees.length;
  return Math.max(forecast.prev_year_count * (1 + growth / 100), 0);
}

export function predictMarkets(bundle, controls, definitions) {
  return Object.fromEntries(Object.entries(bundle.countries).map(([code, market]) => [code, {
    ...market,
    forecasts: market.forecasts.map(forecast => ({
      month: forecast.month, horizon: forecast.horizon, baseline: forecast.baseline,
      importance: forecast.importance,
      predicted: predictForecast(forecast, controls, definitions),
    })),
  }]));
}
