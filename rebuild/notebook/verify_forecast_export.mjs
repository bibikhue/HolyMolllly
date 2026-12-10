// Run after export_forecast_simulation.py: node verify_forecast_export.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { predictForecast } from "../frontend/src/pages/admin/forecastPredict.js";

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const assetRoot = process.argv[2] ? pathToFileURL(resolve(process.argv[2]) + "/") : new URL("../frontend/public/data/forecast/", import.meta.url);
const readAsset = name => JSON.parse(readFileSync(new URL(name, assetRoot), "utf8"));
const config = readAsset("config.json");
if (config.training_end) {
  assert.equal(config.training_start, "2023-01");
  assert.equal(config.training_end, "2025-12");
}
if (config.training_start_by_country) {
  for (const country of ["158", "392", "840"]) assert.equal(config.training_start_by_country[country], "2024-01");
  for (const country of ["156", "all"]) assert.equal(config.training_start_by_country[country], "2023-01");
}
const scenarios = process.argv[3] ? JSON.parse(readFileSync(resolve(process.argv[3]), "utf8")) : read("./results/forecast/verification.json");
const bundles = Object.fromEntries(Object.keys(config.districts).map(code => [code, readAsset(`${code}.json`)]));
let maxError = 0, changed = 0;
for (const scenario of scenarios) {
  const model = bundles[scenario.district].countries[scenario.country].forecasts.find(row => row.horizon === scenario.horizon);
  const predicted = predictForecast(model, scenario.controls, config.controls);
  const error = Math.abs(predicted - scenario.expected);
  maxError = Math.max(maxError, error);
  assert.ok(error < 1e-6, JSON.stringify({ ...scenario, predicted }));
  if (Math.abs(predicted - model.baseline) > 1e-6) changed++;
}
for (const bundle of Object.values(bundles)) {
  if (config.training_end) assert.equal(bundle.training_end, config.training_end);
  assert.equal(bundle.origin_month, config.origin_month);
  for (const [country, market] of Object.entries(bundle.countries)) {
    assert.equal(market.history.length, 7);
    const origin = new Date(`${config.origin_month}-01T00:00:00Z`);
    origin.setUTCMonth(origin.getUTCMonth() - 6);
    assert.equal(market.history[0].month, origin.toISOString().slice(0, 7));
    assert.equal(market.history.at(-1).month, config.origin_month);
    const defaults = config.districts[bundle.district_code].months[config.origin_month];
    for (const forecast of market.forecasts) {
      if (config.training_start_by_country) assert.equal(forecast.training_start, config.training_start_by_country[country]);
      assert.ok(Math.abs(predictForecast(forecast, defaults, config.controls) - forecast.baseline) < 1e-6);
    }
  }
}
assert.ok(changed > 0, "Controls must change predictions in at least some models");
console.log(`${scenarios.length} sklearn/JS scenarios matched; max error ${maxError}; ${changed} changed forecasts; all 240 defaults matched; all 80 histories span origin minus 6 months through origin.`);
