import { createPointMarker, createClusteredPoints } from "../../Map/PointMarkers.js";

const BUS_STOP_COLOR = "#14805e";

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

export function addBusStopMarkers(layer, stops) {
  const markers = [];
  for (const stop of stops) {
    const coordinates = getCoordinates(stop);
    if (!coordinates) continue;
    const name = getBusStopName(stop);
    markers.push(createPointMarker(coordinates, {
      kind: "bus", color: BUS_STOP_COLOR, name,
      popup: () => createBusStopPopup(name, stop),
    }));
  }
  createClusteredPoints(markers).addTo(layer);
  return markers.map((marker) => [marker.getLatLng().lat, marker.getLatLng().lng]);
}

export function setBusStopHoverLocations(hoverManager, stops) {
  hoverManager?.setLocations("busStops", stops.flatMap((stop) => {
    const coordinates = getCoordinates(stop);
    return coordinates ? [{ name: getBusStopName(stop), latitude: coordinates[0], longitude: coordinates[1] }] : [];
  }));
}
