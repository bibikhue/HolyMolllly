import { createPointMarker, createClusteredPoints } from "../Map/PointMarkers.js";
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

function addMarkers(layer, places, color, fallbackCategory, kind) {
  const points = [];
  const markers = [];

  for (const place of places) {
    const latitude = Number(place.latitude);
    const longitude = Number(place.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

    markers.push(createPointMarker([latitude, longitude], {
      kind, color, name: getPlaceName(place, fallbackCategory),
      popup: () => createPopup(place, fallbackCategory),
    }));
    points.push([latitude, longitude]);
  }

  createClusteredPoints(markers).addTo(layer);
  return points;
}

export function addTouristAttractionMarkers(layer, places) {
  return addMarkers(layer, places, "#b04ac5", "관광지", "attraction");
}

export function addExperientialAttractionMarkers(layer, places) {
  return addMarkers(layer, places, "#d65b45", "체험형 관광지", "experience");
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
