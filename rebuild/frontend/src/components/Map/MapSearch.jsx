import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import L from "leaflet";
import { geocodePlace } from "./placeGeocoder.js";
import "./MapSearch.css";

export default function MapSearch({ mapInstance }) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const marker = useRef(null);
  const request = useRef(null);

  useEffect(() => () => {
    request.current?.abort();
    marker.current?.remove();
  }, []);

  async function search(event) {
    event.preventDefault();
    const text = query.trim();
    if (text.length < 2) {
      setError("주소나 장소명을 2자 이상 입력해 주세요.");
      return;
    }
    setError("");
    setResults(null);
    setLoading(true);
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    try {
      const places = await geocodePlace(text, controller.signal);
      if (!controller.signal.aborted) setResults(places);
    } catch {
      if (!controller.signal.aborted) setError("장소 검색에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  function select(place) {
    const map = mapInstance.current;
    if (!map) return;
    marker.current?.remove();
    const content = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = place.name;
    const address = document.createElement("p");
    address.textContent = place.address;
    content.append(title, address);
    marker.current = L.circleMarker([place.latitude, place.longitude], {
      radius: 9, color: "#fff", weight: 3, fillColor: "#0068a9", fillOpacity: 1,
    }).addTo(map).bindPopup(content);
    map.setView([place.latitude, place.longitude], 18);
    marker.current.openPopup();
    setQuery(place.name);
    setResults(null);
  }

  return <div className="map-search" onKeyDown={(event) => { if (event.key === "Escape") { request.current?.abort(); setLoading(false); setResults(null); setError(""); } }}>
    <form className="map-search__form" onSubmit={search} role="search" aria-label={t("주소·장소 검색")}>
      <input type="search" required minLength={2} maxLength={200} value={query} aria-label={t("주소 또는 장소명")} placeholder={t("주소 또는 장소명 검색")} autoComplete="off" onChange={(event) => {
        request.current?.abort(); setLoading(false); setQuery(event.target.value); setResults(null); setError("");
      }} />
      <button type="submit" disabled={loading} aria-label={t(loading ? "검색 중…" : "검색")} aria-busy={loading}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg>
      </button>
    </form>
    {(loading || error || results !== null) && <div className="map-search__panel">
      {loading && <p role="status">{t("검색 중…")}</p>}
      {error && <p role="alert">{t(error)}</p>}
      {results?.length === 0 && <p role="status">{t("검색 결과가 없습니다. 주소나 장소명을 바꿔 검색해 주세요.")}</p>}
      {results?.length > 0 && <ul aria-label={t("검색 결과")}>{results.map((place, index) => <li key={`${place.latitude}-${place.longitude}-${index}`}>
        <button type="button" onClick={() => select(place)}><strong>{place.name}</strong><span>{place.address}</span></button>
      </li>)}</ul>}
      <a className="map-search__source" href="https://photon.komoot.io/" target="_blank" rel="noopener noreferrer">Photon · © OpenStreetMap</a>
    </div>}
  </div>;
}
