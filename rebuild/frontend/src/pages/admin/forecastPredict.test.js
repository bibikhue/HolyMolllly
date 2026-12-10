import test from "node:test";
import assert from "node:assert/strict";
import { predictForecast, predictMarkets } from "./forecastPredict.js";

const definitions = [{ key: "events" }, { key: "seats", transform: "log1p" }];
const forecast = { horizon: 1, month: "2026-09", prev_year_count: 100, baseline: 105,
  trees: [[0, 2, -10, 20], [1, 1, 0, 10]] };

test("RF thresholds, tree averaging and restored visitor counts", () => {
  assert.equal(predictForecast(forecast, { events: 2, seats: 0 }, definitions), 95);
  assert.ok(Math.abs(predictForecast(forecast, { events: 3, seats: 3 }, definitions) - 115) < 1e-10);
  assert.equal(predictForecast({ ...forecast, trees: [-200] }, { events: 0, seats: 0 }, definitions), 0);
});

test("float32 rounding follows sklearn at a split boundary", () => {
  assert.equal(predictForecast(forecast, { events: 2 + 1e-9, seats: 0 }, definitions), 95);
  assert.throws(() => predictForecast(forecast, { events: NaN, seats: 0 }, definitions));
});

test("untrained facility inputs cannot create invented forecast effects or shift RF feature indices", () => {
  const controls = [{ key: "lodging_place_count", inference: false }, ...definitions];
  const original = predictForecast(forecast, { events: 2, seats: 0, lodging_place_count: 5 }, controls);
  const increased = predictForecast(forecast, { events: 2, seats: 0, lodging_place_count: 50 }, controls);
  assert.equal(original, 95);
  assert.equal(increased, original);
});

test("market forecasts retain history and baseline while recalculating conditions", () => {
  const bundle = { countries: { "392": { history: [{ month: "2026-08", count: 90 }], forecasts: [forecast] } } };
  const result = predictMarkets(bundle, { events: 2, seats: 0 }, definitions);
  assert.equal(result["392"].forecasts[0].predicted, 95);
  assert.equal(result["392"].forecasts[0].baseline, 105);
  assert.deepEqual(result["392"].history, bundle.countries["392"].history);
});
