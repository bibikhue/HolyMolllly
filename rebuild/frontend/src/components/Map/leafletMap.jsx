import L from "leaflet";
import "leaflet/dist/leaflet.css";
import enableSmoothWheelZoom from "./smoothWheelZoom.js";

export default function createLeafletMap(container, options = {}) {
  const map = L.map(container, {
    preferCanvas: true,
    ...options,
    zoomSnap: 0.05,
    zoomDelta: 1,
    touchZoom: true,
    bounceAtZoomLimits: false,
    zoomAnimation: true,
    fadeAnimation: true,
    markerZoomAnimation: true,
    inertia: true,
    easeLinearity: 0.15,
    inertiaDeceleration: 3500,
    inertiaMaxSpeed: 1000,
  }).setView(options.center ?? [35.1796, 129.0756], options.zoom ?? 15);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);

  enableSmoothWheelZoom(map);

  return map;
}
