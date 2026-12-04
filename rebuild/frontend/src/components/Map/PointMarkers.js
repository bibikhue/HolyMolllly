import L from "leaflet";
import { groupMapPoints } from "./markerGroups.js";
import "./PointMarkers.css";

const glyphs = {
  bus: '<rect x="5" y="3" width="14" height="16" rx="3"/><path d="M5 11h14M8 19v2m8-2v2M8 15h1m6 0h1M8 6h8"/>',
  train: '<rect x="5" y="2" width="14" height="16" rx="4"/><path d="M5 10h14M8 14h1m6 0h1M8 18l-3 4m11-4 3 4M7 20h10"/>',
  hotel: '<path d="M5 21V3h14v18M3 21h18M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3"/>',
  other: '<path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-7h4v7"/>',
  attraction: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  experience: '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  information: '<path d="M12 10v8M12 6v1"/>',
};

function icon(kind, color, count = 0) {
  return L.divIcon({
    className: `map-point map-point--${kind}${count ? " map-point--cluster" : ""}`,
    html: `<span class="map-point__symbol" style="--point-color:${color}" aria-hidden="true"><svg viewBox="0 0 24 24">${glyphs[kind] || glyphs.attraction}</svg></span>${count ? `<span class="map-point__count">${count}</span>` : ""}`,
    iconSize: [36, 40], iconAnchor: [18, 20], popupAnchor: [0, -18], tooltipAnchor: [0, -18],
  });
}

function textNode(text) {
  const node = document.createElement("span");
  node.textContent = text;
  return node;
}

export function createPointMarker(latlng, { kind, color, name, popup }) {
  const marker = L.marker(latlng, { icon: icon(kind, color), title: name, alt: name,
    mapKind: kind, mapColor: color, keyboard: true });
  marker.bindTooltip(textNode(name), { direction: "top" });
  if (popup) marker.bindPopup(popup);
  return marker;
}

export function createClusteredPoints(markers) {
  const points = markers.map((marker, id) => ({ id, marker, latlng: marker.getLatLng(),
    kind: marker.options.mapKind, color: marker.options.mapColor }));
  let pending;
  let clusters = new Map();
  let activeMap;
  const Group = L.FeatureGroup.extend({
    getBounds() { return L.latLngBounds(points.map((point) => point.latlng)); },
    onAdd(map) {
      activeMap = map;
      L.FeatureGroup.prototype.onAdd.call(this, map);
      map.on("moveend zoomend resize", schedule);
      render();
    },
    onRemove(map) {
      map.off("moveend zoomend resize", schedule);
      clearTimeout(pending);
      L.FeatureGroup.prototype.onRemove.call(this, map);
      activeMap = null;
    },
  });
  const group = new Group();
  for (const marker of markers) marker.on("click", () => {
    if (!activeMap) return;
    activeMap.setView(marker.getLatLng(), Math.max(activeMap.getZoom(), 18));
    marker.openPopup();
  });
  function render() {
    if (!activeMap) return;
    const map = activeMap;
    const viewport = map.getBounds().pad(.15);
    const groups = groupMapPoints(points, {
      project: (latlng) => map.project(latlng, map.getZoom()),
      contains: (latlng) => viewport.contains(latlng), zoom: map.getZoom(),
    });
    const nextLayers = new Set();
    const nextClusters = new Map();
    for (const members of groups) {
      if (members.length === 1) {
        nextLayers.add(members[0].marker);
        continue;
      }
      const key = members.map((point) => point.id).join(",");
      if (clusters.has(key)) {
        const cluster = clusters.get(key);
        nextClusters.set(key, cluster);
        nextLayers.add(cluster);
        continue;
      }
      const bounds = L.latLngBounds(members.map((point) => point.latlng));
      const first = members[0];
      const cluster = L.marker(bounds.getCenter(), {
        icon: icon(first.kind, first.color, members.length),
        title: `${members.length}개 지점 · 클릭하여 확대`, keyboard: true,
      }).bindTooltip(textNode(`${members.length}개 지점 · 클릭하여 확대`));
      cluster.on("click", () => map.fitBounds(bounds, {
        padding: [40, 40], maxZoom: Math.min(map.getMaxZoom(), map.getZoom() + 2),
      }));
      nextLayers.add(cluster);
      nextClusters.set(key, cluster);
    }
    clusters = nextClusters;
    // Preserve individual markers and their open popup when panning/recentering.
    group.eachLayer((layer) => { if (!nextLayers.has(layer)) group.removeLayer(layer); });
    nextLayers.forEach((layer) => { if (!group.hasLayer(layer)) group.addLayer(layer); });
  }
  function schedule() {
    // Wheel zoom emits an end event on every frame. Regroup after input settles,
    // keeping existing markers available while Leaflet moves them normally.
    clearTimeout(pending);
    pending = setTimeout(render, 120);
  }
  return group;
}
