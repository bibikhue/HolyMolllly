import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import trainUrl from "../public_TransPort/busan_train_v6.geojson?url";
import { getAccommodations, getBusStops } from "../../apis/visitors.js";
import addCurrentLocationControl from "../Map/CurrentLocationControl.js";
import createLeafletMap from "../Map/leafletMap.jsx";
import { addBusStopMarkers } from "../public_TransPort/BusStop/BusStop.js";
import { addAccommodationMarkers, isHotelAccommodation } from "./AccommodationMap.js";
import { createSubwayMapData } from "../public_TransPort/subwayLayers.js";
import "../public_TransPort/Subway.css";
import "./StaysMap.css";

const emptyData = { accommodations: [], busStops: [], subway: null };
const initialLoadState = { accommodations: "loading", busStops: "loading", subway: "loading" };

export default function StaysMap() {
  const mapElement = useRef(null);
  const mapInstance = useRef(null);
  const zoomMarkerSizer = useRef(null);
  const layers = useRef({ accommodations: null, busStops: null, transfers: null });
  const routeLayers = useRef(new Map());
  const densityLayers = useRef(new Map());
  const [data, setData] = useState(emptyData);
  const [loadState, setLoadState] = useState(initialLoadState);
  const [errors, setErrors] = useState([]);
  const [visibleLayers, setVisibleLayers] = useState({ accommodations: true, busStops: true, transfers: true });
  const [visibleRoutes, setVisibleRoutes] = useState({});
  const [visibleStationCounts, setVisibleStationCounts] = useState(new Set());

  useEffect(() => {
    const routeLayersForCleanup = routeLayers.current;
    const densityLayersForCleanup = densityLayers.current;
    const map = createLeafletMap(mapElement.current);
    mapInstance.current = map;
    addCurrentLocationControl(map);
    layers.current = {
      accommodations: L.layerGroup().addTo(map),
      busStops: L.layerGroup().addTo(map),
      transfers: L.layerGroup().addTo(map),
    };
    zoomMarkerSizer.current = () => {
      const zoomOffset = (map.getZoom() - 12) * 0.45;
      layers.current.busStops?.eachLayer((layer) => {
        layer.eachLayer?.((marker) => {
          if (typeof marker.setRadius === "function") {
            marker.setRadius(Math.min(7, Math.max(3, marker.options.baseRadius + zoomOffset)));
          }
        });
      });
      layers.current.accommodations?.eachLayer((marker) => {
        if (typeof marker.setRadius === "function") {
          marker.setRadius(Math.min(8, Math.max(3, marker.options.baseRadius + zoomOffset)));
        }
      });
    };
    map.on("zoomend", zoomMarkerSizer.current);

    const resizeObserver = new ResizeObserver(() => map.invalidateSize());
    resizeObserver.observe(mapElement.current);
    const resizeFrame = requestAnimationFrame(() => map.invalidateSize());
    const controller = new AbortController();

    Promise.allSettled([
      getAccommodations(undefined, controller.signal),
      getBusStops(undefined, controller.signal),
      fetch(trainUrl, { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error(`지하철 데이터를 불러오지 못했습니다. (${response.status})`);
        return response.json();
      }),
    ]).then(([accommodationsResult, busStopsResult, subwayResult]) => {
      if (controller.signal.aborted) return;
      const nextData = { ...emptyData };
      const nextLoadState = {};
      const nextErrors = [];

      if (accommodationsResult.status === "fulfilled") {
        nextData.accommodations = accommodationsResult.value.data?.data ?? [];
        nextLoadState.accommodations = "ready";
      } else {
        nextLoadState.accommodations = "error";
        nextErrors.push("숙박시설 위치를 불러오지 못했습니다.");
      }

      if (busStopsResult.status === "fulfilled") {
        nextData.busStops = busStopsResult.value.data?.data ?? [];
        nextLoadState.busStops = "ready";
      } else {
        nextLoadState.busStops = "error";
        nextErrors.push("버스 정류장 위치를 불러오지 못했습니다.");
      }

      if (subwayResult.status === "fulfilled") {
        nextData.subway = createSubwayMapData(subwayResult.value.features ?? []);
        nextLoadState.subway = "ready";
      } else {
        nextLoadState.subway = "error";
        nextErrors.push("지하철 노선과 역 정보를 불러오지 못했습니다.");
      }

      setData(nextData);
      setLoadState(nextLoadState);
      setErrors(nextErrors);
    });

    return () => {
      controller.abort();
      resizeObserver.disconnect();
      cancelAnimationFrame(resizeFrame);
      map.remove();
      mapInstance.current = null;
      zoomMarkerSizer.current = null;
      layers.current = { accommodations: null, busStops: null, transfers: null };
      routeLayersForCleanup.clear();
      densityLayersForCleanup.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    const currentLayers = layers.current;
    if (!map || !currentLayers.accommodations) return;

    const renderer = L.canvas();
    const bounds = L.latLngBounds([]);
    currentLayers.accommodations.clearLayers();
    currentLayers.busStops.clearLayers();
    currentLayers.transfers.clearLayers();
    for (const routeLayer of routeLayers.current.values()) map.removeLayer(routeLayer);
    routeLayers.current.clear();
    for (const densityLayer of densityLayers.current.values()) map.removeLayer(densityLayer);
    densityLayers.current.clear();

    const accommodationPoints = addAccommodationMarkers(currentLayers.accommodations, data.accommodations, renderer);
    const busStopPoints = addBusStopMarkers(currentLayers.busStops, data.busStops, renderer, { map, clusterRadius: 46 });
    [...accommodationPoints, ...busStopPoints].forEach((point) => bounds.extend(point));
    zoomMarkerSizer.current?.();

    if (data.subway) {
      data.subway.routes.forEach((route) => {
        const routeLayer = data.subway.routeLayers.get(route.id);
        if (!routeLayer) return;
        const routeGroup = L.layerGroup([routeLayer]);
        routeLayers.current.set(route.id, routeGroup);
        const routeBounds = routeLayer.getBounds?.();
        if (routeBounds?.isValid()) bounds.extend(routeBounds);
      });
      currentLayers.transfers.addLayer(data.subway.transferLayer);
      const transferBounds = data.subway.transferLayer.getBounds?.();
      if (transferBounds?.isValid()) bounds.extend(transferBounds);
      data.subway.stationDensityLayers.forEach((densityLayer, count) => {
        const densityGroup = L.layerGroup([densityLayer]);
        densityLayers.current.set(count, densityGroup);
      });
    }

    if (bounds.isValid()) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 13 });
  }, [data]);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;
    for (const [key, layer] of Object.entries(layers.current)) {
      if (!layer) continue;
      if (visibleLayers[key] && !map.hasLayer(layer)) map.addLayer(layer);
      if (!visibleLayers[key] && map.hasLayer(layer)) map.removeLayer(layer);
    }
  }, [visibleLayers, data]);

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
  const allTransitLayersVisible = visibleLayers.busStops && allSubwayLayersVisible;
  const someTransitLayersVisible = visibleLayers.busStops || someSubwayLayersVisible;
  const allAccommodationLayersVisible = visibleLayers.accommodations;
  const allLayersVisible = allTransitLayersVisible
    && allAccommodationLayersVisible;
  const someLayersVisible = visibleLayers.accommodations
    || visibleLayers.busStops
    || visibleLayers.transfers
    || subwayRoutes.some((route) => visibleRoutes[route.id] !== false)
    || visibleStationCounts.size > 0;
  const setSubwayGroupVisibility = (visible) => {
    setVisibleLayers((current) => ({ ...current, transfers: visible }));
    setVisibleRoutes(Object.fromEntries(subwayRoutes.map((route) => [route.id, visible])));
    setVisibleStationCounts(visible ? new Set([2, 3]) : new Set());
  };
  const setTransitGroupVisibility = (visible) => {
    setVisibleLayers((current) => ({ ...current, busStops: visible }));
    setSubwayGroupVisibility(visible);
  };
  const setAllLayersVisibility = (visible) => {
    setVisibleLayers({ accommodations: visible, busStops: visible, transfers: visible });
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
        {errors.length > 0 && <p className="stays-map-error" role="alert">{errors.join(" ")}</p>}
      </div>
      <aside className="stays-map-controls" aria-label={"\uC9C0\uB3C4 \uD544\uD130"}>
        <label className="stays-map-all-toggle">
          <input type="checkbox" checked={allLayersVisible} aria-checked={someLayersVisible && !allLayersVisible ? "mixed" : allLayersVisible} ref={(element) => { if (element) element.indeterminate = someLayersVisible && !allLayersVisible; }} onChange={(event) => setAllLayersVisibility(event.target.checked)} />
          <span>{"\uC804\uCCB4 \uB808\uC774\uC5B4 \uD45C\uC2DC"}</span>
        </label>
        <fieldset className="stays-map-filters" aria-label={"\uC9C0\uB3C4 \uB808\uC774\uC5B4 \uD544\uD130"}>
          <legend>{"\uC9C0\uB3C4 \uD45C\uC2DC"}</legend>
          <section className="stays-map-filter-group">
            <h2>{"\uB300\uC911\uAD50\uD1B5"}</h2>
            <label className="stays-map-filter-group__toggle">
              <input type="checkbox" checked={allTransitLayersVisible} aria-checked={someTransitLayersVisible && !allTransitLayersVisible ? "mixed" : allTransitLayersVisible} ref={(element) => { if (element) element.indeterminate = someTransitLayersVisible && !allTransitLayersVisible; }} onChange={(event) => setTransitGroupVisibility(event.target.checked)} />
              <span>{"\uB300\uC911\uAD50\uD1B5 \uC804\uCCB4 \uD45C\uC2DC"}</span>
            </label>
            <label>
              <input type="checkbox" checked={visibleLayers.busStops} onChange={() => toggleLayer("busStops")} />
              <i className="stays-map-swatch stays-map-swatch--bus" />
              <span>{"\uBC84\uC2A4 \uC815\uB958\uC7A5"}<small>{loadState.busStops === "loading" ? "\uBD88\uB7EC\uC624\uB294 \uC911" : `${data.busStops.length.toLocaleString("ko-KR")}\uAC1C`}</small></span>
            </label>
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
          </section>
          <section className="stays-map-filter-group">
            <h2>{"\uC219\uBC15\uC2DC\uC124"}</h2>
            <label>
              <input type="checkbox" checked={visibleLayers.accommodations} onChange={() => toggleLayer("accommodations")} />
              <i className="stays-map-swatch stays-map-swatch--stay" />
              <span>{"\uC219\uBC15\uC2DC\uC124"}<small>{loadState.accommodations === "loading" ? "\uBD88\uB7EC\uC624\uB294 \uC911" : `${data.accommodations.length.toLocaleString("ko-KR")}\uACF3`}</small></span>
            </label>
            <div className="stays-map-filters__detail">
              <span><i className="stays-map-swatch stays-map-swatch--hotel" />{"\uD638\uD154"} {hotelCount.toLocaleString("ko-KR")}{"\uACF3"}</span>
              <span><i className="stays-map-swatch stays-map-swatch--other" />{"\uAE30\uD0C0 \uC219\uBC15"} {otherAccommodationCount.toLocaleString("ko-KR")}{"\uACF3"}</span>
            </div>
          </section>
        </fieldset>
      </aside>
    </div>
  );
}
