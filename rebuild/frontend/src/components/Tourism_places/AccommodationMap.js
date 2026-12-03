import { createPointMarker, createClusteredPoints } from "../Map/PointMarkers.js";
import "./AccommodationMap.css";

export function isHotelAccommodation(place) {
  return String(place.category ?? place.category_nm ?? "").trim() === "호텔";
}

function getAccommodationName(place) {
  return String(place.name ?? place.place_nm ?? place.placeName ?? place.poi_nm ?? "").trim()
    || "숙박시설 이름 없음";
}

function createPopup(name, category, address = "") {
  const content = document.createElement("div");
  content.className = "stays-map-popup";
  const title = document.createElement("strong");
  title.textContent = name;
  const detail = document.createElement("span");
  detail.textContent = category;
  content.append(title, detail);
  if (address) {
    const addressText = document.createElement("p");
    addressText.textContent = address;
    content.append(addressText);
  }
  return content;
}

export function addAccommodationMarkers(layer, places) {
  const points = [];
  const markers = [];
  for (const place of places) {
    const name = getAccommodationName(place);
    const latitude = Number(place.latitude);
    const longitude = Number(place.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
    const isHotel = isHotelAccommodation(place);
    const marker = createPointMarker([latitude, longitude], {
      kind: isHotel ? "hotel" : "other", color: isHotel ? "#2878b5" : "#e88735", name,
      popup: () => createPopup(name, place.category, place.address),
    });
    markers.push(marker);
    points.push([latitude, longitude]);
  }
  createClusteredPoints(markers).addTo(layer);
  return points;
}

export function setAccommodationHoverLocations(hoverManager, accommodations) {
  hoverManager?.setLocations("accommodations", accommodations.map((place) => ({
    name: getAccommodationName(place),
    latitude: place.latitude,
    longitude: place.longitude,
  })));
}
