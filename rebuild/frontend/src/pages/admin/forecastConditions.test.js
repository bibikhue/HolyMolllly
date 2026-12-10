import test from "node:test";
import assert from "node:assert/strict";
import { conditionKey, getConditionValues, updateConditionValues, toEventModelFeatures } from "./forecastConditions.js";

const baseline = {
  mapped_meetings: 2, mapped_exhibitions: 1, mapped_performances: 3,
  mapped_event_days: 10, mapped_weekend_days: 4,
  mapped_large_performances: 2, mapped_capacity_days_log: 6000,
};
const config = { districts: {
  "26350": { months: { "2026-09": baseline, "2026-10": { ...baseline, mapped_meetings: 4 } } },
  "26110": { months: { "2026-09": { ...baseline, mapped_meetings: 0 } } },
} };

test("month and district changes load their own defaults and retain independent edits", () => {
  const edits = { [conditionKey("26350", "2026-09")]: updateConditionValues(baseline, "mapped_meetings", 8) };
  assert.equal(getConditionValues(config, "26350", "2026-10", edits).mapped_meetings, 4);
  assert.equal(getConditionValues(config, "26110", "2026-09", edits).mapped_meetings, 0);
  assert.equal(getConditionValues(config, "26350", "2026-09", edits).mapped_meetings, 8);
  assert.equal(baseline.mapped_meetings, 2);
  assert.equal(getConditionValues(config, "26350", "2027-01", edits), null);
});

test("event edits preserve valid counts, days, and performance capacity", () => {
  const increased = updateConditionValues(baseline, "mapped_meetings", 20);
  assert.equal(increased.mapped_event_days, 24);
  const removed = updateConditionValues(baseline, "mapped_performances", -1);
  assert.equal(removed.mapped_performances, 0);
  assert.equal(removed.mapped_large_performances, 0);
  assert.equal(removed.mapped_capacity_days_log, 0);
  assert.equal(updateConditionValues(baseline, "mapped_weekend_days", 100).mapped_weekend_days, 10);
  assert.equal(updateConditionValues(baseline, "mapped_meetings", NaN), baseline);
});

test("raw seat-days are converted to the model's log scale once", () => {
  assert.equal(toEventModelFeatures(baseline).mapped_capacity_days_log, Math.log1p(6000));
  assert.equal(baseline.mapped_capacity_days_log, 6000);
});
