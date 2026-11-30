import L from "leaflet";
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
  for (const place of places) {
    const name = getAccommodationName(place);
    const latitude = Number(place.latitude);
    const longitude = Number(place.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
    const isHotel = isHotelAccommodation(place);
    const icon = L.divIcon({
      className: `accommodation-icon${isHotel ? " accommodation-icon--hotel" : " accommodation-icon--other"}`,
      html: isHotel
        ? '<span aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21M3 21h18M8 7h2m4 0h2M8 10.5h2m4 0h2M8 14h2m4 0h2M10 21v-3h4v3"/></svg></span>'
        : '<span aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/><path d="M2 10 12 2l10 8"/></svg></span>',
      iconSize: [30, 36],
      iconAnchor: [15, 34],
      popupAnchor: [0, -32],
      tooltipAnchor: [0, -30],
    });
    const marker = L.marker([latitude, longitude], { icon, keyboard: true, title: name });
    marker.bindTooltip(name, { direction: "top", sticky: true, opacity: 0.96 });
    marker.bindPopup(() => createPopup(name, place.category, place.address));
    marker.addTo(layer);
    points.push([latitude, longitude]);
  }
  return points;
}

export function setAccommodationHoverLocations(hoverManager, accommodations) {
  hoverManager?.setLocations("accommodations", accommodations.map((place) => ({
    name: getAccommodationName(place),
    latitude: place.latitude,
    longitude: place.longitude,
  })));
}
