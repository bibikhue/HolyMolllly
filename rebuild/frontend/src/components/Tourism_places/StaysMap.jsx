import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import trainUrl from "../public_TransPort/busan_train_v6.geojson?url";
import { getAccommodations, getBusStops } from "../../apis/visitors.js";
import useMapLocation from "../Map/useMapLocation.js";
import MapSearch from "../Map/MapSearch.jsx";
import LayerOpacityControl from "../Map/LayerOpacityControl.jsx";
import useLayerOpacity from "../Map/useLayerOpacity.js";
import createLeafletMap from "../Map/leafletMap.jsx";
import { addBusStopMarkers } from "../public_TransPort/BusStop/BusStop.js";
import { addAccommodationMarkers, isHotelAccommodation } from "./AccommodationMap.js";
import { createSubwayMapData } from "../public_TransPort/subwayLayers.js";
import "../public_TransPort/Subway.css";
import "./StaysMap.css";

const emptyData = { accommodations: [], busStops: [], subway: null };
const initialLoadState = { accommodations: "loading", busStops: "loading", subway: "loading" };

export default function StaysMap({ currentLocation, onRequestLocation }) {
  const initialLocation = useRef(currentLocation);
  const mapElement = useRef(null);
  const mapInstance = useRef(null);
  const layers = useRef({ accommodations: null, busStops: null, transfers: null });
  const routeLayers = useRef(new Map());
  const densityLayers = useRef(new Map());
  const [data, setData] = useState(emptyData);
  const [loadState, setLoadState] = useState(initialLoadState);
  const [errors, setErrors] = useState([]);
  const [visibleLayers, setVisibleLayers] = useState({ busStops: true, transfers: true });
  const [visibleAccommodationTypes, setVisibleAccommodationTypes] = useState({ hotel: true, other: true });
  const [visibleRoutes, setVisibleRoutes] = useState({});
  const [visibleStationCounts, setVisibleStationCounts] = useState(new Set());
  const [layerOpacity, setLayerOpacity] = useState(100);

  useEffect(() => {
    const routeLayersForCleanup = routeLayers.current;
    const densityLayersForCleanup = densityLayers.current;
    const position = initialLocation.current;
    const map = createLeafletMap(mapElement.current, {
      center: position ? [position.latitude, position.longitude] : [35.1796, 129.0756],
      zoom: 18,
    });
    mapInstance.current = map;
    layers.current = {
      accommodations: L.layerGroup().addTo(map),
      busStops: L.layerGroup().addTo(map),
      transfers: L.layerGroup().addTo(map),
    };
    const resizeObserver = new ResizeObserver(() => map.invalidateSize());
    resizeObserver.observe(mapElement.current);
    const resizeFrame = requestAnimationFrame(() => map.invalidateSize());
    const controller = new AbortController();

    const loadLayer = (key, request, readData, errorMessage) => {
      request.then((result) => {
        if (controller.signal.aborted) return;
        const value = readData(result);
        setData((current) => ({ ...current, [key]: value }));
        setLoadState((current) => ({ ...current, [key]: "ready" }));
      }).catch(() => {
        if (controller.signal.aborted) return;
        setLoadState((current) => ({ ...current, [key]: "error" }));
        setErrors((current) => [...current, errorMessage]);
      });
    };
    loadLayer("accommodations", getAccommodations(undefined, controller.signal),
      (result) => result.data?.data ?? [], "숙박시설 위치를 불러오지 못했습니다.");
    loadLayer("busStops", getBusStops(undefined, controller.signal),
      (result) => result.data?.data ?? [], "버스 정류장 위치를 불러오지 못했습니다.");
    loadLayer("subway", fetch(trainUrl, { signal: controller.signal }).then((response) => {
      if (!response.ok) throw new Error(`지하철 데이터를 불러오지 못했습니다. (${response.status})`);
      return response.json();
    }), (result) => createSubwayMapData(result.features ?? []), "지하철 노선과 역 정보를 불러오지 못했습니다.");

    return () => {
      controller.abort();
      resizeObserver.disconnect();
      cancelAnimationFrame(resizeFrame);
      map.remove();
      mapInstance.current = null;
      layers.current = { accommodations: null, busStops: null, transfers: null };
      routeLayersForCleanup.clear();
      densityLayersForCleanup.clear();
    };
  }, []);

  useMapLocation(mapInstance, currentLocation, onRequestLocation);
  useLayerOpacity(mapInstance, layers, routeLayers, densityLayers, layerOpacity / 100);

  useEffect(() => {
    const map = mapInstance.current;
    const currentLayers = layers.current;
    if (!map || !currentLayers.accommodations) return;

    currentLayers.accommodations.clearLayers();
    addAccommodationMarkers(currentLayers.accommodations, data.accommodations.filter((place) =>
      visibleAccommodationTypes[isHotelAccommodation(place) ? "hotel" : "other"]));
  }, [data.accommodations, visibleAccommodationTypes]);

  useEffect(() => {
    const map = mapInstance.current;
    const busStops = layers.current.busStops;
    if (!map || !busStops) return;
    busStops.clearLayers();
    addBusStopMarkers(busStops, data.busStops);
  }, [data.busStops]);

  useEffect(() => {
    const map = mapInstance.current;
    const currentLayers = layers.current;
    if (!map || !currentLayers.transfers) return;
    currentLayers.transfers.clearLayers();
    for (const routeLayer of routeLayers.current.values()) map.removeLayer(routeLayer);
    routeLayers.current.clear();
    for (const densityLayer of densityLayers.current.values()) map.removeLayer(densityLayer);
    densityLayers.current.clear();

    if (data.subway) {
      data.subway.routes.forEach((route) => {
        const routeLayer = data.subway.routeLayers.get(route.id);
        if (!routeLayer) return;
        const routeGroup = L.layerGroup([routeLayer]);
        routeLayers.current.set(route.id, routeGroup);
      });
      currentLayers.transfers.addLayer(data.subway.transferLayer);
      data.subway.stationDensityLayers.forEach((densityLayer, count) => {
        const densityGroup = L.layerGroup([densityLayer]);
        densityLayers.current.set(count, densityGroup);
      });
    }

  }, [data.subway]);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;
    for (const [key, layer] of Object.entries(layers.current)) {
      if (!layer) continue;
      const visible = key === "accommodations"
        ? visibleAccommodationTypes.hotel || visibleAccommodationTypes.other : visibleLayers[key];
      if (visible && !map.hasLayer(layer)) map.addLayer(layer);
      if (!visible && map.hasLayer(layer)) map.removeLayer(layer);
    }
  }, [visibleLayers, visibleAccommodationTypes, data]);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;
    for (const [routeId, layer] of routeLayers.current) {
      if (visibleRoutes[routeId] !== false && !map.hasLayer(layer)) map.addLayer(layer);
      if (visibleRoutes[routeId] === false && map.hasLayer(layer)) map.removeLayer(layer);
    }
  }, [visibleRoutes, data]);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;
    for (const [count, layer] of densityLayers.current) {
      if (visibleStationCounts.has(count) && !map.hasLayer(layer)) map.addLayer(layer);
      if (!visibleStationCounts.has(count) && map.hasLayer(layer)) map.removeLayer(layer);
    }
  }, [visibleStationCounts, data]);

  const toggleLayer = (key) => setVisibleLayers((current) => ({ ...current, [key]: !current[key] }));
  const subwayRoutes = data.subway?.routes ?? [];
  const allSubwayLayersVisible = visibleLayers.transfers
    && subwayRoutes.every((route) => visibleRoutes[route.id] !== false)
    && visibleStationCounts.has(2)
    && visibleStationCounts.has(3);
  const someSubwayLayersVisible = visibleLayers.transfers
    || subwayRoutes.some((route) => visibleRoutes[route.id] !== false)
    || visibleStationCounts.size > 0;
  const allAccommodationLayersVisible = visibleAccommodationTypes.hotel && visibleAccommodationTypes.other;
  const someAccommodationLayersVisible = visibleAccommodationTypes.hotel || visibleAccommodationTypes.other;
  const allLayersVisible = visibleLayers.busStops && allSubwayLayersVisible && allAccommodationLayersVisible;
  const someLayersVisible = someAccommodationLayersVisible
    || visibleLayers.busStops
    || visibleLayers.transfers
    || subwayRoutes.some((route) => visibleRoutes[route.id] !== false)
    || visibleStationCounts.size > 0;
  const setSubwayGroupVisibility = (visible) => {
    setVisibleLayers((current) => ({ ...current, transfers: visible }));
    setVisibleRoutes(Object.fromEntries(subwayRoutes.map((route) => [route.id, visible])));
    setVisibleStationCounts(visible ? new Set([2, 3]) : new Set());
  };
  const setAllLayersVisibility = (visible) => {
    setVisibleLayers({ busStops: visible, transfers: visible });
    setVisibleAccommodationTypes({ hotel: visible, other: visible });
    setVisibleRoutes(Object.fromEntries(subwayRoutes.map((route) => [route.id, visible])));
    setVisibleStationCounts(visible ? new Set([2, 3]) : new Set());
  };
  const hotelCount = data.accommodations.filter(isHotelAccommodation).length;
  const otherAccommodationCount = data.accommodations.length - hotelCount;
  const subwayStationCount = (routeId) => data.subway?.locations.filter((station) => station.routeId === routeId).length ?? 0;
  const transferCount = data.subway?.transferLayer.getLayers().length ?? 0;
  const stationDensityCount = (count) => Math.floor((data.subway?.stationDensityLayers.get(count)?.getLayers().length ?? 0) / 2);
  const pending = Object.values(loadState).some((status) => status === "loading");

  return (
    <div className="stays-map-layout" aria-busy={pending}>
      <div className="stays-map-wrap">
        <div ref={mapElement} className="stays-map-canvas" aria-label={"\uBD80\uC0B0 \uBC84\uC2A4 \uC815\uB958\uC7A5, \uC9C0\uD558\uCCA0, \uC219\uBC15\uC2DC\uC124 \uC9C0\uB3C4"} />
        <MapSearch mapInstance={mapInstance} />
        {errors.length > 0 && <p className="stays-map-error" role="alert">{errors.join(" ")}</p>}
      </div>
      <aside className="stays-map-controls" aria-label={"\uC9C0\uB3C4 \uD544\uD130"}>
        <fieldset className="stays-map-filters">
          <legend>숙박시설</legend>
          <div className="stays-map-filter-group">
            <label>
              <input type="checkbox" checked={allAccommodationLayersVisible} aria-checked={someAccommodationLayersVisible && !allAccommodationLayersVisible ? "mixed" : allAccommodationLayersVisible} ref={(element) => { if (element) element.indeterminate = someAccommodationLayersVisible && !allAccommodationLayersVisible; }} onChange={(event) => setVisibleAccommodationTypes({ hotel: event.target.checked, other: event.target.checked })} />
              <i className="stays-map-swatch stays-map-swatch--stay" />
              <span>{"\uC219\uBC15\uC2DC\uC124"}<small>{loadState.accommodations === "loading" ? "\uBD88\uB7EC\uC624\uB294 \uC911" : `${data.accommodations.length.toLocaleString("ko-KR")}\uACF3`}</small></span>
            </label>
            <div className="stays-map-filters__detail">
              <label><input type="checkbox" checked={visibleAccommodationTypes.hotel} onChange={(event) => setVisibleAccommodationTypes((current) => ({ ...current, hotel: event.target.checked }))} /><i className="stays-map-swatch stays-map-swatch--hotel" /><span>호텔<small>{hotelCount.toLocaleString("ko-KR")}곳</small></span></label>
              <label><input type="checkbox" checked={visibleAccommodationTypes.other} onChange={(event) => setVisibleAccommodationTypes((current) => ({ ...current, other: event.target.checked }))} /><i className="stays-map-swatch stays-map-swatch--other" /><span>기타 숙박<small>{otherAccommodationCount.toLocaleString("ko-KR")}곳</small></span></label>
            </div>
          </div>
        </fieldset>
        <fieldset className="stays-map-filters">
          <legend>지하철</legend>
          <div className="stays-map-filter-group">
            <label className="stays-map-filter-group__toggle">
              <input type="checkbox" checked={allSubwayLayersVisible} aria-checked={someSubwayLayersVisible && !allSubwayLayersVisible ? "mixed" : allSubwayLayersVisible} ref={(element) => { if (element) element.indeterminate = someSubwayLayersVisible && !allSubwayLayersVisible; }} onChange={(event) => setSubwayGroupVisibility(event.target.checked)} />
              <span>{"\uC9C0\uD558\uCCA0 \uC804\uCCB4 \uD45C\uC2DC"}</span>
            </label>
            {subwayRoutes.map((route) => (
              <label key={route.id}>
                <input type="checkbox" checked={visibleRoutes[route.id] !== false} onChange={() => setVisibleRoutes((current) => ({ ...current, [route.id]: current[route.id] === false }))} />
                <i className="stays-map-swatch stays-map-swatch--route" style={{ "--route-color": route.color }} />
                <span>{route.name}<small>{`${subwayStationCount(route.id).toLocaleString("ko-KR")}\uC5ED`}</small></span>
              </label>
            ))}
            <label>
              <input type="checkbox" checked={visibleLayers.transfers} onChange={() => toggleLayer("transfers")} />
              <i className="stays-map-swatch stays-map-swatch--transfer" />
              <span>{"\uD658\uC2B9 \uAD6C\uAC04"}<small>{loadState.subway === "loading" ? "\uBD88\uB7EC\uC624\uB294 \uC911" : `${transferCount.toLocaleString("ko-KR")}\uAC1C`}</small></span>
            </label>
            {[2, 3].map((count) => (
              <label key={count} className="stays-map-density-option">
                <input type="checkbox" checked={visibleStationCounts.has(count)} onChange={() => setVisibleStationCounts((current) => {
                  const next = new Set(current);
                  if (next.has(count)) next.delete(count);
                  else next.add(count);
                  return next;
                })} />
                <i className={`subway-density-filter__badge subway-density-filter__badge--${count}`} aria-hidden="true">{count}</i>
                <span>{"\uBC18\uACBD 500m \uB0B4 \uC5ED "}{count}{"\uAC1C"}<small>{loadState.subway === "loading" ? "\uBD88\uB7EC\uC624\uB294 \uC911" : `${stationDensityCount(count).toLocaleString("ko-KR")}\uACF3`}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="stays-map-filters">
          <legend>버스</legend>
          <div className="stays-map-filter-group">
            <label>
              <input type="checkbox" checked={visibleLayers.busStops} onChange={() => toggleLayer("busStops")} />
              <i className="stays-map-swatch stays-map-swatch--bus" />
              <span>{"\uBC84\uC2A4 \uC815\uB958\uC7A5"}<small>{loadState.busStops === "loading" ? "\uBD88\uB7EC\uC624\uB294 \uC911" : `${data.busStops.length.toLocaleString("ko-KR")}\uAC1C`}</small></span>
            </label>
          </div>
        </fieldset>
        <label className="stays-map-all-toggle">
          <input type="checkbox" checked={allLayersVisible} aria-checked={someLayersVisible && !allLayersVisible ? "mixed" : allLayersVisible} ref={(element) => { if (element) element.indeterminate = someLayersVisible && !allLayersVisible; }} onChange={(event) => setAllLayersVisibility(event.target.checked)} />
          <span>{"\uC804\uCCB4 \uB808\uC774\uC5B4 \uD45C\uC2DC"}</span>
        </label>
        <LayerOpacityControl value={layerOpacity} onChange={setLayerOpacity} />
      </aside>
    </div>
  );
}
