import assert from "node:assert/strict";
import test from "node:test";
import { groupMapPoints } from "./markerGroups.js";

const point = (id, x, y, kind = "bus", color = "green") => ({ id, kind, color, latlng: { x, y } });
const settings = { project: (latlng) => latlng, contains: () => true, zoom: 12 };

test("nearby markers form one cluster when zoomed out", () => {
  const groups = groupMapPoints([point(1, 5, 8), point(2, 15, 18), point(3, 180, 180)], settings);
  assert.deepEqual(groups.map((group) => group.length), [2, 1]);
});

test("different types and subway route colors remain separate", () => {
  const points = [point(1, 10, 10), point(2, 10, 10, "hotel", "blue"),
    point(3, 10, 10, "train", "orange"), point(4, 10, 10, "train", "green")];
  assert.equal(groupMapPoints(points, settings).length, 4);
});

test("zoom 18 separates individual markers", () => {
  const points = [point(1, 1, 1), point(2, 2, 2), point(3, 3, 3)];
  assert.equal(groupMapPoints(points, settings).length, 1);
  assert.equal(groupMapPoints(points, { ...settings, zoom: 18 }).length, 3);
});

test("offscreen markers are not rendered", () => {
  const groups = groupMapPoints([point(1, 10, 10), point(2, 300, 10)], {
    ...settings, contains: (latlng) => latlng.x < 100,
  });
  assert.equal(groups.flat().length, 1);
  assert.equal(groups[0][0].id, 1);
});

test("all visible source markers appear exactly once", () => {
  const points = Array.from({ length: 1000 }, (_, id) => point(id, id % 100, Math.floor(id / 100) * 10));
  const grouped = groupMapPoints(points, settings).flat();
  assert.equal(grouped.length, 1000);
  assert.equal(new Set(grouped.map((item) => item.id)).size, 1000);
});

test("empty input gives no clusters", () => {
  assert.deepEqual(groupMapPoints([], settings), []);
});
