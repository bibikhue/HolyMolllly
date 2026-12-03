import assert from "node:assert/strict";
import test from "node:test";
import { geocodePlace, readGeocoderResults } from "./placeGeocoder.js";

const feature = (name, coordinates = [129.04, 35.11]) => ({ geometry: { coordinates },
  properties: { name, country: "대한민국", state: "부산광역시", city: "부산광역시", street: "중앙대로" } });

test("geographic search requests coordinates without any map or database data", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => ({ ok: true,
    json: async () => ({ features: [feature("부산역")] }) }));
  const places = await geocodePlace("  부산역  ");
  assert.equal(places[0].name, "부산역");
  assert.equal(places[0].latitude, 35.11);
  const url = fetch.mock.calls[0].arguments[0];
  assert.equal(url.hostname, "photon.komoot.io");
  assert.equal(url.searchParams.get("q"), "부산역");
  assert.equal(url.searchParams.get("limit"), "5");
});

test("repeated searches reuse cached results", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => ({ ok: true,
    json: async () => ({ features: [feature("검색 캐시 테스트")] }) }));
  await geocodePlace("검색 캐시 테스트");
  await geocodePlace(" 검색   캐시 테스트 ");
  assert.equal(fetch.mock.callCount(), 1);
});

test("empty geographic results are valid", () => {
  assert.deepEqual(readGeocoderResults({ features: [] }), []);
});

test("invalid coordinates and duplicate places are skipped", () => {
  const places = readGeocoderResults({ features: [null, feature("위도 오류", [129, 999]),
    feature("좌표 없음", [null, null]), feature("문자 좌표", ["bad", 35]), feature("부산역"), feature("부산역")] });
  assert.equal(places.length, 1);
  assert.equal(places[0].address, "대한민국 부산광역시 중앙대로");
});

test("malformed payload and HTTP errors do not masquerade as empty results", async (t) => {
  assert.throws(() => readGeocoderResults({ error: "unavailable" }));
  t.mock.method(globalThis, "fetch", async () => ({ ok: false, status: 503 }));
  await assert.rejects(geocodePlace("검색 연결 실패 테스트"), /503/);
});

test("cancelled searches do not issue requests", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => { throw new Error("should not run"); });
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(geocodePlace("검색 취소 테스트", controller.signal), { name: "AbortError" });
  assert.equal(fetch.mock.callCount(), 0);
});
