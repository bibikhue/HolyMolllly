import assert from "node:assert/strict";
import test from "node:test";
import enableSmoothWheelZoom from "./smoothWheelZoom.js";

function setup(t, initialZoom = 12) {
  const frames = new Map();
  const restoreGlobals = [];
  let frameId = 0;
  for (const [name, value] of Object.entries({
    requestAnimationFrame: (callback) => { frames.set(++frameId, callback); return frameId; },
    cancelAnimationFrame: (id) => frames.delete(id),
  })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    restoreGlobals.push(() => { if (original) Object.defineProperty(globalThis, name, original); else delete globalThis[name]; });
  }
  const handlers = new Map();
  let wheel;
  let zoom = initialZoom;
  const calls = [];
  const container = { clientHeight: 600,
    addEventListener: (name, handler, options) => { assert.equal(name, "wheel"); assert.equal(options.passive, false); wheel = handler; },
    removeEventListener: () => { wheel = null; },
  };
  const map = { getContainer: () => container, getZoom: () => zoom,
    getMinZoom: () => 0, getMaxZoom: () => 19,
    scrollWheelZoom: { disable() { map.nativeDisabled = true; } },
    mouseEventToContainerPoint: (event) => [event.clientX, event.clientY],
    on: (name, handler) => handlers.set(name, handler), off: (name) => handlers.delete(name),
    once: (name, handler) => handlers.set(name, handler),
    setZoomAround: (point, nextZoom, options) => {
      handlers.get("zoomstart")?.();
      zoom = Math.round(nextZoom / .05) * .05;
      calls.push({ point, zoom, options });
    },
  };
  const destroy = enableSmoothWheelZoom(map);
  t.after(() => { destroy(); restoreGlobals.forEach((restore) => restore()); });
  return { map, calls, handlers, destroy, setZoom: (value) => { zoom = value; },
    flush: () => { const pending = [...frames.values()]; frames.clear(); pending.forEach((callback) => callback()); },
    wheel: (properties = {}) => {
      let prevented = false;
      wheel?.({ deltaY: -2, deltaMode: 0, ctrlKey: false, clientX: 100, clientY: 200,
        target: { closest: () => null }, preventDefault: () => { prevented = true; }, ...properties });
      return prevented;
    },
  };
}

test("small trackpad inputs accumulate across frames instead of being lost to snapping", (t) => {
  const view = setup(t);
  for (let index = 0; index < 20; index++) { view.wheel(); view.flush(); }
  assert.ok(Math.abs(view.map.getZoom() - 12.3) < .001);
  assert.equal(view.map.nativeDisabled, true);
  assert.deepEqual(view.calls.at(-1).options, { animate: false });
});

test("ctrl-wheel pinch zooms and prevents browser page zoom", (t) => {
  const view = setup(t);
  for (let index = 0; index < 20; index++) { assert.equal(view.wheel({ ctrlKey: true }), true); view.flush(); }
  view.flush();
  assert.ok(Math.abs(view.map.getZoom() - 12.5) < .001);
  assert.equal(view.calls.length, 20);
});

test("scroll direction, pointer position and line-based events are respected", (t) => {
  const view = setup(t);
  view.wheel({ deltaY: 1, deltaMode: 1, clientX: 20, clientY: 30 });
  view.flush();
  assert.ok(Math.abs(view.map.getZoom() - 11.85) < .001);
  assert.deepEqual(view.calls[0].point, [20, 30]);
});

test("zoom stays within supported map limits", (t) => {
  const view = setup(t, 18);
  for (let index = 0; index < 100; index++) { view.wheel({ deltaY: -10000 }); view.flush(); }
  assert.equal(view.map.getZoom(), 19);
  for (let index = 0; index < 100; index++) { view.wheel({ deltaY: 10000 }); view.flush(); }
  assert.equal(view.map.getZoom(), 0);
});

test("button or external zoom resets the touchpad gesture target", (t) => {
  const view = setup(t);
  view.wheel(); view.flush();
  view.setZoom(15); view.handlers.get("zoomstart")();
  view.wheel({ deltaY: -40 }); view.flush();
  assert.ok(Math.abs(view.map.getZoom() - 15.25) < .001);
});

test("unload removes listeners and queued animation work", (t) => {
  const view = setup(t);
  view.wheel(); view.handlers.get("unload")(); view.flush();
  assert.equal(view.calls.length, 0);
  assert.equal(view.handlers.has("zoomstart"), false);
});


test("large bursts cannot jump more than a quarter level per frame", (t) => {
  const view = setup(t);
  for (let index = 0; index < 100; index++) view.wheel({ deltaY: -1000 });
  view.flush();
  assert.equal(view.map.getZoom(), 12.25);
  view.flush();
  assert.equal(view.calls.length, 1);
});
