import L from "leaflet";

function getBusStopName(stop) {
  return String(stop.name ?? stop.bus_stop_name ?? stop.busStopName ?? stop.nm ?? "").trim() || "버스 정류장";
}

function getCoordinates(place) {
  const latitude = Number(place.latitude ?? place.lat);
  const longitude = Number(place.longitude ?? place.lng ?? place.lon);
  return Number.isFinite(latitude) && Number.isFinite(longitude) ? [latitude, longitude] : null;
}

function createBusStopPopup(name, stop) {
  const content = document.createElement("div");
  content.className = "bus-stop-map-popup";
  const title = document.createElement("strong");
  title.textContent = name;
  content.append(title);
  const code = stop.bus_stop_id ?? stop.busStopId ?? stop.stop_id ?? stop.code;
  if (code != null && String(code).trim()) {
    const detail = document.createElement("span");
    detail.textContent = `정류장 코드: ${code}`;
    content.append(detail);
  }
  return content;
}

function addClusteredBusStops(layer, stops, map, clusterRadius) {
  const entries = stops.flatMap((stop) => {
    const coordinates = getCoordinates(stop);
    return coordinates ? [{ stop, coordinates, name: getBusStopName(stop) }] : [];
  });
  const clusterLayer = L.layerGroup().addTo(layer);

  const render = () => {
    if (!map || !map.getContainer()) return;
    clusterLayer.clearLayers();
    const buckets = new Map();
    const zoom = map.getZoom();
    const cellSize = Math.max(28, clusterRadius * (zoom < 13 ? 1.6 : 1));
    for (const entry of entries) {
      const pixel = map.project(entry.coordinates, zoom);
      const key = `${Math.floor(pixel.x / cellSize)}:${Math.floor(pixel.y / cellSize)}`;
      const bucket = buckets.get(key) ?? [];
      bucket.push(entry);
      buckets.set(key, bucket);
    }

    for (const group of buckets.values()) {
      if (group.length > 1) {
        const bounds = L.latLngBounds(group.map((entry) => entry.coordinates));
        const marker = L.circleMarker(bounds.getCenter(), {
          radius: 9, color: "#fff", weight: 1.5, fillColor: "#2878b5", fillOpacity: 0.5,
        });
        marker.bindTooltip(`${group.length.toLocaleString("ko-KR")}\uAC1C \uBC84\uC2A4 \uC815\uB958\uC7A5`);
        marker.on("click", () => map.fitBounds(bounds, { maxZoom: Math.min(map.getMaxZoom(), map.getZoom() + 2), padding: [24, 24] }));
        marker.addTo(clusterLayer);
        continue;
      }

      const [{ stop, coordinates, name }] = group;
      const marker = L.circleMarker(coordinates, {
        radius: 6, baseRadius: 6, color: "#fff", weight: 1.5,
        fillColor: "#2878b5", fillOpacity: 0.5, interactive: true,
      });
      marker.bindTooltip(name, { direction: "top", sticky: true });
      marker.bindPopup(() => createBusStopPopup(name, stop));
      marker.addTo(clusterLayer);
    }
  };

  render();
  map.on("zoomend", render);
  clusterLayer.once("remove", () => map.off("zoomend", render));
  return entries.map((entry) => entry.coordinates);
}

export function addBusStopMarkers(layer, stops, renderer, { showTooltip = true, map = null, clusterRadius = 46 } = {}) {
  if (map) return addClusteredBusStops(layer, stops, map, clusterRadius);

  const points = [];
  for (const stop of stops) {
    const coordinates = getCoordinates(stop);
    if (!coordinates) continue;
    const name = getBusStopName(stop);
    const marker = L.circleMarker(coordinates, {
      renderer, radius: 6, baseRadius: 6, interactive: true,
      color: "#fff", weight: 1.5, fillColor: "#2878b5", fillOpacity: 0.5,
    });
    marker.bindPopup(() => createBusStopPopup(name, stop));
    if (showTooltip) marker.bindTooltip(name, { direction: "top", sticky: true });
    marker.addTo(layer);
    points.push(coordinates);
  }
  return points;
}

export function setBusStopHoverLocations(hoverManager, stops) {
  hoverManager?.setLocations("busStops", stops.flatMap((stop) => {
    const coordinates = getCoordinates(stop);
    return coordinates ? [{ name: getBusStopName(stop), latitude: coordinates[0], longitude: coordinates[1] }] : [];
  }));
}
