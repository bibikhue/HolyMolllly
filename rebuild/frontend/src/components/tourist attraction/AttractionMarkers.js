import L from "leaflet";
import "./AttractionMarkers.css";

function getPlaceName(place, fallbackName) {
  return String(place.name ?? place.place_nm ?? place.placeName ?? place.poi_nm ?? "").trim()
    || fallbackName;
}

function createPopup(place, fallbackCategory) {
  const content = document.createElement("div");
  content.className = "tourist-attraction-popup";

  const title = document.createElement("strong");
  title.textContent = getPlaceName(place, fallbackCategory);
  const category = document.createElement("span");
  category.textContent = place.category || fallbackCategory;
  content.append(title, category);

  if (place.address) {
    const address = document.createElement("p");
    address.textContent = place.address;
    content.append(address);
  }

  return content;
}

function addMarkers(layer, places, renderer, color, fallbackCategory) {
  const points = [];

  for (const place of places) {
    const latitude = Number(place.latitude);
    const longitude = Number(place.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

    L.circleMarker([latitude, longitude], {
      renderer,
      radius: 5,
      color: "#fff",
      weight: 1.5,
      fillColor: color,
      fillOpacity: 0.92,
    })
      .bindPopup(() => createPopup(place, fallbackCategory))
      .addTo(layer);
    points.push([latitude, longitude]);
  }

  return points;
}

export function addTouristAttractionMarkers(layer, places, renderer) {
  return addMarkers(layer, places, renderer, "#b04ac5", "관광지");
}

export function addExperientialAttractionMarkers(layer, places, renderer) {
  return addMarkers(layer, places, renderer, "#d65b45", "체험형 관광지");
}

export function setTouristAttractionHoverLocations(hoverManager, places) {
  hoverManager?.setLocations("touristAttractions", places.map((place) => ({
    name: getPlaceName(place, "관광지 이름 없음"),
    latitude: place.latitude,
    longitude: place.longitude,
  })));
}

export function setExperientialAttractionHoverLocations(hoverManager, places) {
  hoverManager?.setLocations("experientialAttractions", places.map((place) => ({
    name: getPlaceName(place, "체험시설 이름 없음"),
    latitude: place.latitude,
    longitude: place.longitude,
  })));
}
