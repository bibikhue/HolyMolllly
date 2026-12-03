import L from "leaflet";
import { createPointMarker, createClusteredPoints } from "../Map/PointMarkers.js";

function createPopup(office) {
  const content = document.createElement("div");
  content.className = "tourist-attraction-popup";

  const title = document.createElement("strong");
  title.textContent = office.name;
  const type = document.createElement("span");
  type.textContent = "관광 안내소";
  content.append(title, type);

  if (office.address) {
    const address = document.createElement("p");
    address.textContent = office.address;
    content.append(address);
  }
  if (office.operating_hours) {
    const hours = document.createElement("p");
    hours.textContent = `운영시간: ${office.operating_hours}`;
    content.append(hours);
  }
  if (office.supported_languages) {
    const languages = document.createElement("p");
    languages.textContent = `지원 언어: ${office.supported_languages}`;
    content.append(languages);
  }

  return content;
}

export function addTouristInformationMarkers(layer, offices) {
  const points = [];
  const markers = [];
  for (const office of offices) {
    const latitude = Number(office.latitude);
    const longitude = Number(office.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

    markers.push(createPointMarker([latitude, longitude], {
      kind: "information", color: "#1769aa", name: office.name || "관광 안내소",
      popup: () => createPopup(office),
    }));
    points.push([latitude, longitude]);
  }
  createClusteredPoints(markers).addTo(layer);
  return points;
}

export function createTouristInformationPopupController(map) {
  let offices = [];
  const popup = L.popup({ closeButton: true, autoPan: true, maxWidth: 320 });
  const mapElement = map.getContainer();

  const handleMapClick = (event) => {
    const pointer = map.mouseEventToContainerPoint(event);
    let nearestOffice = null;
    let nearestDistance = Infinity;

    for (const office of offices) {
      const latitude = Number(office.latitude);
      const longitude = Number(office.longitude);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
      const location = L.latLng(latitude, longitude);
      const distance = map.latLngToContainerPoint(location).distanceTo(pointer);
      if (distance < nearestDistance) {
        nearestOffice = { office, location };
        nearestDistance = distance;
      }
    }

    if (!nearestOffice || nearestDistance > 18) {
      map.closePopup(popup);
      return;
    }

    map.closeTooltip();
    popup.setLatLng(nearestOffice.location).setContent(createPopup(nearestOffice.office)).openOn(map);
  };

  mapElement.addEventListener("click", handleMapClick);

  return {
    setOffices(nextOffices) {
      offices = nextOffices;
    },
    destroy() {
      mapElement.removeEventListener("click", handleMapClick);
      map.closePopup(popup);
      offices = [];
    },
  };
}

export function setTouristInformationHoverLocations(hoverManager, offices) {
  hoverManager?.setLocations("touristInformation", offices.map((office) => ({
    name: String(office.name ?? office.place_nm ?? "").trim() || "관광 안내소 이름 없음",
    latitude: office.latitude,
    longitude: office.longitude,
  })));
}
