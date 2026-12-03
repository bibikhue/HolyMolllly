import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function createLeafletMap(container, options = {}) {
  const map = L.map(container, {
    preferCanvas: true,
    ...options,
    zoomSnap: 0.25,
    zoomDelta: 1,
    wheelPxPerZoomLevel: 160,
    zoomAnimation: true,
    fadeAnimation: true,
    markerZoomAnimation: true,
    inertia: true,
    easeLinearity: 0.2,
    inertiaDeceleration: 2000,
  }).setView(options.center ?? [35.1796, 129.0756], options.zoom ?? 15);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);

  return map;
}
