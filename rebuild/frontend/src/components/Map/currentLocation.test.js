/* global process */
import assert from "node:assert/strict";
import test from "node:test";

let moduleId = 0;
async function setup(t, geolocation) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  Object.defineProperty(globalThis, "navigator", { configurable: true, value: { geolocation } });
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, "navigator", descriptor);
    else delete globalThis.navigator;
  });
  return import(`./currentLocation.js?test=${process.pid}-${++moduleId}`);
}

test("initial requests share one browser lookup and reuse the result", async (t) => {
  const requests = [];
  const { getCurrentLocation } = await setup(t, { getCurrentPosition: (...args) => requests.push(args) });
  const first = getCurrentLocation();
  assert.equal(getCurrentLocation(), first);
  assert.equal(requests.length, 1);
  assert.deepEqual(requests[0][2], { enableHighAccuracy: false, timeout: 7000, maximumAge: 60000 });
  requests[0][0]({ coords: { latitude: 35.2, longitude: 129.1, accuracy: 80, altitude: 10 } });
  assert.deepEqual(await first, { latitude: 35.2, longitude: 129.1, accuracy: 80 });
  assert.equal(getCurrentLocation(), first);
});

test("manual refresh updates the shared coordinates using a fresh precise lookup", async (t) => {
  const requests = [];
  const { getCurrentLocation } = await setup(t, { getCurrentPosition: (...args) => requests.push(args) });
  const initial = getCurrentLocation();
  requests[0][0]({ coords: { latitude: 35, longitude: 129, accuracy: 500 } });
  await initial;
  const refreshed = getCurrentLocation({ refresh: true });
  assert.notEqual(initial, refreshed);
  assert.deepEqual(requests[1][2], { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  requests[1][0]({ coords: { latitude: 35.1, longitude: 129.1, accuracy: 10 } });
  assert.equal((await refreshed).accuracy, 10);
  assert.equal(getCurrentLocation(), refreshed);
});

test("denied permission is reused without repeated automatic requests and can be retried explicitly", async (t) => {
  const requests = [];
  const { getCurrentLocation } = await setup(t, { getCurrentPosition: (...args) => requests.push(args) });
  const initial = getCurrentLocation();
  requests[0][1]({ code: 1 });
  await assert.rejects(initial, (error) => error.code === 1);
  assert.equal(getCurrentLocation(), initial);
  assert.equal(requests.length, 1);
  const retried = getCurrentLocation({ refresh: true });
  requests[1][0]({ coords: { latitude: 35, longitude: 129, accuracy: 30 } });
  assert.equal((await retried).latitude, 35);
});

test("unsupported geolocation rejects so maps retain their fallback", async (t) => {
  const { getCurrentLocation } = await setup(t, undefined);
  await assert.rejects(getCurrentLocation(), (error) => error.code === 2);
});
