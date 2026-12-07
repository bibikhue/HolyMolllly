const FIELDS = ["address", "usage_day", "operating_hours", "holiday", "usage_amount", "homepage"];

export function themePlaceDetails(place, fallback = {}) {
  const clean = (value) => {
    const text = String(value ?? "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").trim();
    return ["-", "nan", "none", "null", "정보없음", "정보 없음"].includes(text.toLowerCase()) ? "" : text;
  };
  return Object.fromEntries(FIELDS.map((field) => {
    if (field === "homepage") return [field, homepageUrl(place[field]) ? String(place[field]).trim() : homepageUrl(fallback[field]) ? String(fallback[field]).trim() : ""];
    return [field, clean(place[field]) || clean(fallback[field])];
  }));
}

export function homepageUrl(value) {
  const candidate = String(value || "").match(/https?:\/\/[^\s<>"']+|www\.[^\s<>"']+/i)?.[0];
  if (!candidate) return null;
  try {
    const url = new URL(candidate.startsWith("www.") ? `https://${candidate}` : candidate);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

export function fillMissingPlaceDetails(days, foundPlaces) {
  const byName = new Map(foundPlaces.map((place) => [place.name, place]));
  const enrich = (place) => ({ ...place, ...themePlaceDetails(place, byName.get(place.name) || {}) });
  return days.map((day) => ({ ...day, stops: day.stops.map((stop) => ({
    ...enrich(stop),
    ...(stop.place_details ? { place_details: stop.place_details.map(enrich) } : {}),
  })) }));
}
