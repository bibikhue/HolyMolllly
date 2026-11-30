import L from "leaflet";

const CELL_SIZE = 0.0015;

export default function createLocationHoverManager(map) {
  const locationsByCell = new Map();
  const tooltip = L.tooltip({ direction: "top", offset: [0, -10], opacity: 1, permanent: false });

  const setLocations = (source, locations) => {
    for (const [key, entries] of locationsByCell) {
      const remaining = entries.filter((entry) => entry.source !== source);
      if (remaining.length) locationsByCell.set(key, remaining);
      else locationsByCell.delete(key);
    }

    for (const location of locations) {
      const latitude = Number(location.latitude);
      const longitude = Number(location.longitude);
      const name = String(location.name ?? "").trim();
      if (!name || !Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;

      const key = `${Math.floor(latitude / CELL_SIZE)}:${Math.floor(longitude / CELL_SIZE)}`;
      const entries = locationsByCell.get(key) ?? [];
      entries.push({ source, name, latlng: L.latLng(latitude, longitude) });
      locationsByCell.set(key, entries);
    }
  };

  const handleMouseMove = (event) => {
    const latitudeCell = Math.floor(event.latlng.lat / CELL_SIZE);
    const longitudeCell = Math.floor(event.latlng.lng / CELL_SIZE);
    let nearest = null;
    let nearestDistance = Infinity;

    for (let latOffset = -1; latOffset <= 1; latOffset += 1) {
      for (let lngOffset = -1; lngOffset <= 1; lngOffset += 1) {
        const key = `${latitudeCell + latOffset}:${longitudeCell + lngOffset}`;
        for (const location of locationsByCell.get(key) ?? []) {
          const distance = map.latLngToContainerPoint(location.latlng).distanceTo(event.containerPoint);
          if (distance < nearestDistance) {
            nearest = location;
            nearestDistance = distance;
          }
        }
      }
    }

    const hitRadius = map.getZoom() >= 15 ? 16 : 12;
    if (!nearest || nearestDistance > hitRadius) {
      if (map.hasLayer(tooltip)) map.removeLayer(tooltip);
      return;
    }

    const currentContent = tooltip.getContent();
    if (!(currentContent instanceof HTMLElement) || currentContent.textContent !== nearest.name) {
      const content = document.createElement("span");
      content.textContent = nearest.name;
      tooltip.setContent(content);
    }
    tooltip.setLatLng(nearest.latlng);
    if (!map.hasLayer(tooltip)) tooltip.addTo(map);
  };

  const hideTooltip = () => {
    if (map.hasLayer(tooltip)) map.removeLayer(tooltip);
  };

  map.on("mousemove", handleMouseMove);
  map.on("mouseout", hideTooltip);

  return {
    setLocations,
    destroy() {
      map.off("mousemove", handleMouseMove);
      map.off("mouseout", hideTooltip);
      hideTooltip();
      locationsByCell.clear();
    },
  };
}
