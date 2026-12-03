import L from "leaflet";
import "./leafletMap.css";

export default function addCurrentLocationControl(map, { autoLocate = true, requestLocation } = {}) {
  let accuracyCircle = null;
  let locationMarker = null;
  let locationButton = null;
  let lastCoordinates = null;
  let removed = false;

  const setButtonMessage = (message) => {
    locationButton.title = message;
    locationButton.setAttribute("aria-label", message);
  };

  const showLocation = (coords) => {
    if (removed || coords === lastCoordinates) return;
    lastCoordinates = coords;
    const position = [coords.latitude, coords.longitude];
    accuracyCircle?.remove();
    locationMarker?.remove();
    accuracyCircle = L.circle(position, {
      radius: coords.accuracy, color: "#64748b", weight: 1,
      opacity: 0.65, dashArray: "5 6", fill: true,
      fillColor: "#94a3b8", fillOpacity: 0.08, interactive: false,
    }).addTo(map);
    locationMarker = L.marker(position, {
      icon: L.divIcon({
        className: "leaflet-user-location",
        html: '<span class="leaflet-user-location__pulse" aria-hidden="true"></span><span class="leaflet-user-location__pulse leaflet-user-location__pulse--delayed" aria-hidden="true"></span><span class="leaflet-user-location__dot" aria-hidden="true"></span>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -12],
      }),
      title: "내 현재 위치",
      alt: "내 현재 위치",
      zIndexOffset: 1000,
    }).addTo(map).bindPopup("내 현재 위치");
    map.setView(position, Math.max(map.getZoom(), 18));
    locationButton.disabled = false;
    setButtonMessage("현재 위치로 이동");
  };

  const handleError = (error) => {
    if (removed) return;
    locationButton.disabled = false;
    setButtonMessage(error.code === 1
      ? "브라우저에서 위치 권한을 허용해 주세요."
      : "현재 위치를 가져오지 못했습니다. 다시 눌러 주세요.");
  };

  const requestCurrentLocation = ({ highAccuracy = false } = {}) => {
    if (!requestLocation && !navigator.geolocation) {
      setButtonMessage("이 브라우저에서는 위치 기능을 사용할 수 없습니다.");
      return;
    }
    locationButton.disabled = true;
    setButtonMessage("현재 위치를 찾는 중입니다.");
    if (requestLocation) {
      requestLocation().then(showLocation, handleError);
    } else {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => showLocation(coords), handleError,
        { enableHighAccuracy: highAccuracy, timeout: highAccuracy ? 15000 : 7000, maximumAge: highAccuracy ? 0 : 60000 },
      );
    }
  };

  const control = L.control({ position: "bottomright" });
  control.onAdd = () => {
    const container = L.DomUtil.create("div", "leaflet-current-location-control");
    locationButton = L.DomUtil.create("button", "leaflet-current-location", container);
    locationButton.type = "button";
    setButtonMessage("현재 위치로 이동");
    locationButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"></circle><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"></path><circle cx="12" cy="12" r="8"></circle></svg>';
    L.DomEvent.disableClickPropagation(container);
    L.DomEvent.on(locationButton, "click", (event) => {
      L.DomEvent.preventDefault(event);
      requestCurrentLocation({ highAccuracy: true });
    });
    return container;
  };
  const stop = () => {
    removed = true;
    if (locationButton) L.DomEvent.off(locationButton);
  };
  control.onRemove = () => {
    stop();
    map.off("unload", stop);
    accuracyCircle?.remove();
    locationMarker?.remove();
  };
  map.once("unload", stop);
  control.setLocation = showLocation;
  control.addTo(map);
  if (autoLocate) requestCurrentLocation();
  return control;
}
