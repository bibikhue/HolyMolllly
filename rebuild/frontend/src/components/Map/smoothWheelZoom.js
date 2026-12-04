export default function enableSmoothWheelZoom(map) {
  const container = map.getContainer();
  map.scrollWheelZoom.disable();
  let targetZoom = map.getZoom();
  let cursor;
  let frame;
  let idle;
  let active = false;
  let applying = false;

  const stopGesture = () => {
    if (applying) return;
    active = false;
    cancelAnimationFrame(frame);
    frame = undefined;
    clearTimeout(idle);
  };
  const render = () => {
    frame = undefined;
    applying = true;
    try {
      map.setZoomAround(cursor, targetZoom, { animate: false });
    } finally {
      applying = false;
    }
  };
  const onWheel = (event) => {
    if (!event.deltaY || event.target.closest?.(".leaflet-control")) return;
    event.preventDefault();
    if (!active) {
      targetZoom = map.getZoom();
      active = true;
    }
    const unit = event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? container.clientHeight : 1;
    // Desktop trackpad pinch arrives as ctrl+wheel; touchscreen pinch uses Leaflet touchZoom.
    const pixelsPerLevel = event.ctrlKey ? 80 : 140;
    // Discard excess input rather than queuing a large jump after a fast gesture.
    const currentZoom = map.getZoom();
    const nextZoom = targetZoom - event.deltaY * unit / pixelsPerLevel;
    targetZoom = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(),
      Math.max(currentZoom - 0.25, Math.min(currentZoom + 0.25, nextZoom))));
    cursor = map.mouseEventToContainerPoint(event);
    if (frame === undefined) frame = requestAnimationFrame(render);
    clearTimeout(idle);
    idle = setTimeout(() => { active = false; }, 180);
  };

  container.addEventListener("wheel", onWheel, { passive: false });
  map.on("zoomstart", stopGesture);
  const destroy = () => {
    container.removeEventListener("wheel", onWheel);
    map.off("zoomstart", stopGesture);
    cancelAnimationFrame(frame);
    clearTimeout(idle);
  };
  map.once("unload", destroy);
  return destroy;
}
