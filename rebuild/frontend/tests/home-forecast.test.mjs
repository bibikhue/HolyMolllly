import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { monthlyVisitorSeries } from "../src/pages/home/monthlyVisitorSeries.js";

const data = { visitorMonths: ["2026-07", "2026-08"], visitorValues: [90, 100] };
const forecast = { origin_month: "2026-08", origin_actual_count: 100, district_count: 16,
  forecasts: [110.2, 120.3, 130.4].map((count, index) => ({ month: `2026-${String(index + 9).padStart(2, "0")}`, horizon: index + 1, count })) };

test("red forecast starts at the last observed count, then includes exactly three new months", () => {
  const result = monthlyVisitorSeries(data, forecast);
  assert.equal(result.hasForecast, true);
  assert.deepEqual(result.series[0].y, [90, 100]);
  assert.deepEqual(result.series[1].x, ["2026-08-01", "2026-09-01", "2026-10-01", "2026-11-01"]);
  assert.deepEqual(result.series[1].y, [100, 110.2, 120.3, 130.4]);
  assert.equal(result.series[1].color, "#e34b4b");
  assert.deepEqual(result.series[1].marker.size, [0, 8, 8, 8]);
  assert.equal(result.series[1].marker.size.filter(size => size > 0).length, 3);
});

test("outdated or inconsistent forecast does not attach to newer actuals", () => {
  for (const value of [
    { ...forecast, origin_month: "2026-07" },
    { ...forecast, origin_actual_count: 101 },
    { ...forecast, district_count: 15 },
    { ...forecast, forecasts: forecast.forecasts.slice(0, 2) },
    { ...forecast, forecasts: forecast.forecasts.map(row => ({ ...row, count: NaN })) },
  ]) {
    const result = monthlyVisitorSeries(data, value);
    assert.equal(result.hasForecast, false);
    assert.equal(result.series.length, 1);
    assert.ok(result.issue);
  }
  assert.equal(monthlyVisitorSeries(data, null).series.length, 1);
});

test("exported city forecast equals all 16 all-nationality model baselines without rounding", () => {
  const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
  const city = read("../public/data/home-forecast.json");
  const config = read("../public/data/forecast/config.json");
  const markets = Object.keys(config.districts).map(code => read(`../public/data/forecast/${code}.json`).countries.all);
  assert.equal(markets.length, 16);
  assert.equal(city.origin_actual_count, markets.reduce((sum, market) => sum + market.history.at(-1).count, 0));
  for (let index = 0; index < 3; index++) {
    assert.equal(city.forecasts[index].count, markets.reduce((sum, market) => sum + market.forecasts[index].baseline, 0));
  }
});
