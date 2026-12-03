const cache = new Map();

export function readGeocoderResults(payload) {
  if (!Array.isArray(payload?.features)) throw new Error("Invalid geocoder response");
  const places = [];
  const seen = new Set();
  for (const feature of payload.features) {
    const properties = feature?.properties;
    const coordinates = feature?.geometry?.coordinates;
    if (!properties || !Array.isArray(coordinates) || coordinates.length < 2) continue;
    if (coordinates.slice(0, 2).some((value) => value == null || String(value).trim() === "")) continue;
    const [longitude, latitude] = coordinates.map(Number);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) continue;
    const address = [...new Set([properties.country, properties.state, properties.city,
      properties.district, properties.street, properties.housenumber].filter(Boolean))].join(" ");
    const name = String(properties.name || properties.street || address).trim();
    const key = `${name}:${latitude}:${longitude}`;
    if (!name || seen.has(key)) continue;
    seen.add(key);
    places.push({ name, address, latitude, longitude });
    if (places.length === 5) break;
  }
  return places;
}

export async function geocodePlace(query, signal) {
  signal?.throwIfAborted();
  const text = query.trim().replace(/\s+/g, " ");
  const key = text.toLowerCase();
  const cached = cache.get(key);
  if (cached && Date.now() - cached.time < 600000) return cached.places;
  const url = new URL(import.meta.env?.VITE_MAP_SEARCH_URL || "https://photon.komoot.io/api/");
  url.search = new URLSearchParams({ q: text, limit: "5", lat: "35.1796", lon: "129.0756" }).toString();
  const timeout = AbortSignal.timeout(12000);
  const response = await fetch(url, { signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
  if (!response.ok) throw new Error(`Geocoder HTTP ${response.status}`);
  const places = readGeocoderResults(await response.json());
  signal?.throwIfAborted();
  cache.set(key, { time: Date.now(), places });
  if (cache.size > 100) cache.delete(cache.keys().next().value);
  return places;
}
