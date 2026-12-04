import test from "node:test";
import assert from "node:assert/strict";
import { getEventsByDate } from "./eventDays.js";

test("holidays count as separate one-day schedules without changing event filters", () => {
  const events = [{ event_id: "holiday-US-2026-12-25", category: "holiday", start_date: "2026-12-25", end_date: "2026-12-25" },
    { event_id: 1, category: "mice", start_date: "2026-12-24", end_date: "2026-12-26" }];
  const options = { month: "2026-12", categories: ["holiday"], start: "2026-12-01", end: null };
  const indexed = getEventsByDate(events, options);
  assert.equal(indexed.size, 1);
  assert.equal(indexed.get("2026-12-25").length, 1);
  assert.equal(getEventsByDate(events, { ...options, categories: ["mice", "holiday"] }).get("2026-12-25").length, 2);
});

const events = [
  { event_id: 1, category: "mice", start_date: "2026-12-01", end_date: "2026-12-03" },
  { event_id: 2, category: "festival", start_date: "2026-11-29", end_date: "2026-12-02" },
  { event_id: 3, category: "concert", start_date: "2026-12-03", end_date: "2026-12-04" },
];
const options = { month: "2026-12", categories: ["mice", "festival", "concert"], start: "2026-12-02", end: "2026-12-03" };

test("counts all overlapping events and clips to the inclusive alert period", () => {
  const result = getEventsByDate(events, options);
  assert.deepEqual([...result.keys()], ["2026-12-02", "2026-12-03"]);
  assert.deepEqual(result.get("2026-12-02").map((event) => event.event_id), [1, 2]);
  assert.deepEqual(result.get("2026-12-03").map((event) => event.event_id), [1, 3]);
});

test("category selections control counts and daily agenda together", () => {
  const result = getEventsByDate(events, { ...options, categories: ["festival"] });
  assert.equal(result.size, 1);
  assert.deepEqual(result.get("2026-12-02"), [events[1]]);
  assert.equal(getEventsByDate(events, { ...options, categories: [] }).size, 0);
});

test("ongoing alerts include later events without an end date", () => {
  const result = getEventsByDate(events, { ...options, end: null });
  assert.deepEqual(result.get("2026-12-04"), [events[2]]);
});

test("cross-year events are clipped to the visible month", () => {
  const result = getEventsByDate([
    { event_id: 4, category: "mice", start_date: "2025-12-31", end_date: "2027-01-01" },
    { event_id: 5, category: "mice", start_date: "2027-01-01", end_date: "2027-01-04" },
  ], { ...options, start: "2026-01-01", end: null });
  assert.equal(result.size, 31);
  assert.equal(result.get("2026-12-31")[0].event_id, 4);
  assert.equal(result.has("2027-01-01"), false);
});

test("leap-year February includes the 29th but not March", () => {
  const result = getEventsByDate([
    { event_id: 6, category: "mice", start_date: "2024-01-01", end_date: "2024-03-02" },
  ], { ...options, month: "2024-02", start: "2024-01-01", end: null });
  assert.equal(result.size, 29);
  assert.equal(result.get("2024-02-29").length, 1);
});

test("empty dates, reversed periods and empty data produce no events", () => {
  assert.equal(getEventsByDate(events, { ...options, start: "" }).size, 0);
  assert.equal(getEventsByDate(events, { ...options, start: "2026-12-04", end: "2026-12-02" }).size, 0);
  assert.equal(getEventsByDate([], options).size, 0);
});
