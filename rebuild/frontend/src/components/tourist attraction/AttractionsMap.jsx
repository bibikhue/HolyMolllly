import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import trainUrl from "../public_TransPort/busan_train_v6.geojson?url";
import { getBusStops, getTouristAttractions, getExperientialAttractions, getTouristInformationCenters } from "../../apis/visitors.js";
import useMapLocation from "../Map/useMapLocation.js";
import MapSearch from "../Map/MapSearch.jsx";
import LayerOpacityControl from "../Map/LayerOpacityControl.jsx";
import useLayerOpacity from "../Map/useLayerOpacity.js";
import createLeafletMap from "../Map/leafletMap.jsx";
import { addBusStopMarkers } from "../public_TransPort/BusStop/BusStop.js";
import { createSubwayMapData } from "../public_TransPort/subwayLayers.js";
import "../public_TransPort/Subway.css";
import {
  addExperientialAttractionMarkers,
  addTouristAttractionMarkers,
} from "./AttractionMarkers.js";
import {
  addTouristInformationMarkers,
} from "./TouristInformationMarkers.js";
import "./AttractionsMap.css";

const emptyData = { busStops: [], attractions: [], experiences: [], touristInformation: [], subway: null };
const initialLoadState = { busStops: "loading", attractions: "loading", experiences: "loading", touristInformation: "loading", subway: "loading" };
const tourismLayerKeys = ["attractions", "experiences", "touristInformation"];

export default function AttractionsMap({ currentLocation, onRequestLocation }) {
  const initialLocation = useRef(currentLocation);
  const mapElement = useRef(null);
  const mapInstance = useRef(null);
  const layers = useRef({ busStops: null, attractions: null, experiences: null, touristInformation: null, transfers: null });
  const routeLayers = useRef(new Map());
  const densityLayers = useRef(new Map());
  const [data, setData] = useState(emptyData);
  const [loadState, setLoadState] = useState(initialLoadState);
  const [errors, setErrors] = useState([]);
  const [visibleLayers, setVisibleLayers] = useState({ busStops: true, attractions: true, experiences: true, touristInformation: true, transfers: true });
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
      busStops: L.layerGroup().addTo(map),
      attractions: L.layerGroup().addTo(map),
      experiences: L.layerGroup().addTo(map),
      touristInformation: L.layerGroup().addTo(map),
      transfers: L.layerGroup().addTo(map),
    };

    const resizeObserver = new ResizeObserver(() => map.invalidateSize());
    resizeObserver.observe(mapElement.current);
    const resizeFrame = requestAnimationFrame(() => map.invalidateSize());

    return () => {
      cancelAnimationFrame(resizeFrame);
      resizeObserver.disconnect();
      for (const layer of routeLayersForCleanup.values()) map.removeLayer(layer);
      for (const layer of densityLayersForCleanup.values()) map.removeLayer(layer);
      map.remove();
      mapInstance.current = null;
      layers.current = { busStops: null, attractions: null, experiences: null, touristInformation: null, transfers: null };
      routeLayersForCleanup.clear();
      densityLayersForCleanup.clear();
    };
  }, []);

  useMapLocation(mapInstance, currentLocation, onRequestLocation);
  useLayerOpacity(mapInstance, layers, routeLayers, densityLayers, layerOpacity / 100);

  useEffect(() => {
    const controller = new AbortController();
    Promise.allSettled([
      getBusStops(undefined, controller.signal),
      getTouristAttractions(undefined, controller.signal),
      getExperientialAttractions(undefined, controller.signal),
      getTouristInformationCenters(undefined, controller.signal),
      fetch(trainUrl, { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new Error(`Subway GeoJSON request failed: ${response.status}`);
        return response.json();
      }),
    ]).then(([busStopsResult, attractionsResult, experiencesResult, informationResult, subwayResult]) => {
      if (controller.signal.aborted) return;
      const nextData = { ...emptyData };
      const nextLoadState = {};
      const nextErrors = [];
      const requests = [
        ["busStops", busStopsResult, "\uBC84\uC2A4 \uC815\uB958\uC7A5 \uC704\uCE58\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."],
        ["attractions", attractionsResult, "\uAD00\uAD11\uC9C0 \uC704\uCE58\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."],
        ["experiences", experiencesResult, "\uCCB4\uD5D8\uD615 \uAD00\uAD11\uC9C0 \uC704\uCE58\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."],
      ];

      for (const [key, result, errorMessage] of requests) {
        if (result.status === "fulfilled") {
          nextData[key] = result.value.data?.data ?? [];
          nextLoadState[key] = "ready";
        } else {
          nextLoadState[key] = "error";
          nextErrors.push(errorMessage);
        }
      }

      if (informationResult.status === "fulfilled") {
        nextData.touristInformation = informationResult.value.data?.data ?? [];
        nextLoadState.touristInformation = "ready";
      } else {
        nextLoadState.touristInformation = "error";
        nextErrors.push("\uAD00\uAD11 \uC548\uB0B4\uC18C \uC704\uCE58\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
      }

      if (subwayResult.status === "fulfilled") {
        nextData.subway = createSubwayMapData(subwayResult.value.features ?? []);
        nextLoadState.subway = "ready";
      } else {
        nextLoadState.subway = "error";
        nextErrors.push("\uC9C0\uD558\uCCA0 \uB178\uC120 \uC815\uBCF4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
      }

      setData(nextData);
      setLoadState(nextLoadState);
      setErrors(nextErrors);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    const currentLayers = layers.current;
    if (!map || !currentLayers.busStops) return;

    Object.values(currentLayers).forEach((layer) => layer?.clearLayers());
    for (const layer of routeLayers.current.values()) map.removeLayer(layer);
    routeLayers.current.clear();
    for (const layer of densityLayers.current.values()) map.removeLayer(layer);
    densityLayers.current.clear();

    addBusStopMarkers(currentLayers.busStops, data.busStops);
    addTouristAttractionMarkers(currentLayers.attractions, data.attractions);
    addExperientialAttractionMarkers(currentLayers.experiences, data.experiences);
    addTouristInformationMarkers(currentLayers.touristInformation, data.touristInformation);

    if (data.subway) {
      data.subway.routes.forEach((route) => {
        const routeLayer = data.subway.routeLayers.get(route.id);
        if (!routeLayer) return;
        routeLayers.current.set(route.id, L.layerGroup([routeLayer]));
      });
      currentLayers.transfers.addLayer(data.subway.transferLayer);
      data.subway.stationDensityLayers.forEach((layer, count) => densityLayers.current.set(count, layer));
    }

  }, [data]);

  useEffect(() => {
    const map = mapInstance.current;
    const currentLayers = layers.current;
    if (!map || !currentLayers.busStops) return;

    const setLayerVisibility = (layer, visible) => {
      if (!layer) return;
      if (visible && !map.hasLayer(layer)) layer.addTo(map);
      if (!visible && map.hasLayer(layer)) map.removeLayer(layer);
    };
    Object.entries(currentLayers).forEach(([key, layer]) => setLayerVisibility(layer, visibleLayers[key]));
    for (const [routeId, layer] of routeLayers.current) setLayerVisibility(layer, visibleRoutes[routeId] !== false);
    for (const [count, layer] of densityLayers.current) setLayerVisibility(layer, visibleStationCounts.has(count));

  }, [data, visibleLayers, visibleRoutes, visibleStationCounts]);

  const toggleLayer = (key) => setVisibleLayers((current) => ({ ...current, [key]: !current[key] }));
  const subwayRoutes = data.subway?.routes ?? [];
  const allTourismLayersVisible = tourismLayerKeys.every((key) => visibleLayers[key]);
  const someTourismLayersVisible = tourismLayerKeys.some((key) => visibleLayers[key]);
  const allSubwayLayersVisible = subwayRoutes.length > 0
    && visibleLayers.transfers
    && subwayRoutes.every((route) => visibleRoutes[route.id] !== false)
    && visibleStationCounts.has(2) && visibleStationCounts.has(3);
  const someSubwayLayersVisible = visibleLayers.transfers
    || subwayRoutes.some((route) => visibleRoutes[route.id] !== false) || visibleStationCounts.size > 0;
  const allLayersVisible = allTourismLayersVisible && allSubwayLayersVisible && visibleLayers.busStops;
  const someLayersVisible = visibleLayers.busStops || someTourismLayersVisible
    || visibleLayers.transfers
    || subwayRoutes.some((route) => visibleRoutes[route.id] !== false)
    || visibleStationCounts.size > 0;
  const setTourismGroupVisibility = (visible) => setVisibleLayers((current) => ({
    ...current,
    ...Object.fromEntries(tourismLayerKeys.map((key) => [key, visible])),
  }));
  const setSubwayGroupVisibility = (visible) => {
    setVisibleRoutes(Object.fromEntries(subwayRoutes.map((route) => [route.id, visible])));
    setVisibleLayers((current) => ({ ...current, transfers: visible }));
    setVisibleStationCounts(visible ? new Set([2, 3]) : new Set());
  };
  const setAllLayersVisibility = (visible) => {
    setTourismGroupVisibility(visible);
    setSubwayGroupVisibility(visible);
    setVisibleLayers((current) => ({ ...current, busStops: visible }));
  };
  const pending = Object.values(loadState).some((status) => status === "loading");

  return (
    <div className="attractions-map-layout" aria-busy={pending}>
      <div className="attractions-map-wrap">
        <div ref={mapElement} className="attractions-map-canvas" aria-label={"\uBD80\uC0B0 \uAD00\uAD11\uC9C0, \uCCB4\uD5D8\uD615 \uAD00\uAD11\uC9C0, \uBC84\uC2A4 \uC815\uB958\uC7A5, \uC9C0\uD558\uCCA0 \uC9C0\uB3C4"} />
        <MapSearch mapInstance={mapInstance} />
        {errors.length > 0 && <p className="attractions-map-error" role="alert">{errors.join(" ")}</p>}
      </div>
      <aside className="attractions-map-controls" aria-label={"\uC9C0\uB3C4 \uD544\uD130"}>
        <fieldset className="attractions-map-filters">
          <legend>관광지·체험시설</legend>
          <div className="attractions-map-filter-group">
            <label className="attractions-map-filter-group__toggle">
              <input type="checkbox" checked={allTourismLayersVisible} aria-checked={someTourismLayersVisible && !allTourismLayersVisible ? "mixed" : allTourismLayersVisible} ref={(element) => { if (element) element.indeterminate = someTourismLayersVisible && !allTourismLayersVisible; }} onChange={(event) => setTourismGroupVisibility(event.target.checked)} />
              <span>{"\uC804\uCCB4 \uD45C\uC2DC"}</span>
            </label>

            <label>
              <input type="checkbox" checked={visibleLayers.attractions} onChange={() => toggleLayer("attractions")} />
              <i className="attractions-map-swatch attractions-map-swatch--attraction" />
              <span>{"\uAD00\uAD11\uC9C0"}<small>{data.attractions.length.toLocaleString("ko-KR")}{loadState.attractions === "loading" ? " \u00B7 \uBD88\uB7EC\uC624\uB294 \uC911" : ""}</small></span>
            </label>
            <label>
              <input type="checkbox" checked={visibleLayers.experiences} onChange={() => toggleLayer("experiences")} />
              <i className="attractions-map-swatch attractions-map-swatch--experience" />
              <span>{"\uCCB4\uD5D8\uD615 \uAD00\uAD11\uC9C0"}<small>{data.experiences.length.toLocaleString("ko-KR")}{loadState.experiences === "loading" ? " \u00B7 \uBD88\uB7EC\uC624\uB294 \uC911" : ""}</small></span>
            </label>
            <label>
              <input type="checkbox" checked={visibleLayers.touristInformation} onChange={() => toggleLayer("touristInformation")} />
              <i className="attractions-map-swatch attractions-map-swatch--information" />
              <span>{"\uAD00\uAD11 \uC548\uB0B4\uC18C"}<small>{data.touristInformation.length.toLocaleString("ko-KR")}{loadState.touristInformation === "loading" ? " \u00B7 \uBD88\uB7EC\uC624\uB294 \uC911" : ""}</small></span>
            </label>
          </div>
        </fieldset>
        <fieldset className="attractions-map-filters">
          <legend>지하철</legend>
          <div className="attractions-map-filter-group">
            <label className="attractions-map-filter-group__toggle">
              <input type="checkbox" checked={allSubwayLayersVisible} aria-checked={someSubwayLayersVisible && !allSubwayLayersVisible ? "mixed" : allSubwayLayersVisible} ref={(element) => { if (element) element.indeterminate = someSubwayLayersVisible && !allSubwayLayersVisible; }} disabled={subwayRoutes.length === 0} onChange={(event) => setSubwayGroupVisibility(event.target.checked)} />
              <span>{"\uC804\uCCB4 \uD45C\uC2DC"}</span>
            </label>
            {subwayRoutes.map((route) => (
              <label key={route.id}>
                <input type="checkbox" checked={visibleRoutes[route.id] !== false} onChange={() => setVisibleRoutes((current) => ({ ...current, [route.id]: current[route.id] === false }))} />
                <i className="attractions-map-swatch attractions-map-swatch--route" style={{ "--route-color": route.color }} />
                <span>{route.name}<small>{data.subway.locations.filter((station) => station.routeId === route.id).length.toLocaleString("ko-KR")}{"\uC5ED"}</small></span>
              </label>
            ))}
            <label>
              <input type="checkbox" checked={visibleLayers.transfers} onChange={() => toggleLayer("transfers")} />
              <i className="attractions-map-swatch attractions-map-swatch--transfer" />
              <span>{"\uD658\uC2B9 \uAD6C\uAC04"}</span>
            </label>
            {[2, 3].map((count) => (
              <label key={count} className="attractions-map-density-option">
                <input type="checkbox" checked={visibleStationCounts.has(count)} onChange={() => setVisibleStationCounts((current) => {
                  const next = new Set(current);
                  if (next.has(count)) next.delete(count);
                  else next.add(count);
                  return next;
                })} />
                <i className={`subway-density-filter__badge subway-density-filter__badge--${count}`} aria-hidden="true">{count}</i>
                <span>{"\uBC18\uACBD 500m \uB0B4 \uC5ED "}{count}{"\uAC1C"}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="attractions-map-filters">
          <legend>버스</legend>
          <div className="attractions-map-filter-group">
            <label>
              <input type="checkbox" checked={visibleLayers.busStops} onChange={() => toggleLayer("busStops")} />
              <i className="attractions-map-swatch attractions-map-swatch--bus" />
              <span>{"\uBC84\uC2A4 \uC815\uB958\uC7A5"}<small>{data.busStops.length.toLocaleString("ko-KR")}{loadState.busStops === "loading" ? " \u00B7 \uBD88\uB7EC\uC624\uB294 \uC911" : ""}</small></span>
            </label>
          </div>
        </fieldset>
        <label className="attractions-map-all-toggle">
          <input type="checkbox" checked={allLayersVisible} aria-checked={someLayersVisible && !allLayersVisible ? "mixed" : allLayersVisible} ref={(element) => { if (element) element.indeterminate = someLayersVisible && !allLayersVisible; }} onChange={(event) => setAllLayersVisibility(event.target.checked)} />
          <span>{"\uC804\uCCB4 \uB808\uC774\uC5B4 \uD45C\uC2DC"}</span>
        </label>
        <LayerOpacityControl value={layerOpacity} onChange={setLayerOpacity} />
      </aside>
    </div>
  );
}
