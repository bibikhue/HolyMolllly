export const THEME_SEARCH_CACHE_KEY = "mapsosa-theme-course-lists-v1";
export const THEME_ITINERARY_STORAGE_KEY = "mapsosa-theme-itinerary-draft-v1";
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const DETAIL_FIELDS = ["address", "usage_day", "holiday", "operating_hours", "usage_amount", "homepage"];
const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const named = (value) => object(value) && typeof value.name === "string" && value.name.trim().length > 0;
const detailsValid = (value) => DETAIL_FIELDS.every((field) => value[field] === undefined || typeof value[field] === "string") && (value.place_details === undefined || (Array.isArray(value.place_details) && value.place_details.every((place) => named(place) && DETAIL_FIELDS.every((field) => place[field] === undefined || typeof place[field] === "string"))));
const dateValid = (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;

export function validThemeDraft(draft) {
  if (!object(draft) || draft.version !== 1 || !Array.isArray(draft.days) || !draft.days.length || !Array.isArray(draft.itinerary) || draft.days.length !== draft.itinerary.length) return false;
  if (typeof draft.district !== "string" || typeof draft.theme !== "string" || typeof draft.includeAddedCourses !== "boolean") return false;
  if (!Number.isInteger(draft.selectedDay) || draft.selectedDay < 0 || draft.selectedDay >= draft.days.length) return false;
  if (!object(draft.dayFilters) || Object.values(draft.dayFilters).some((filters) => !object(filters) || typeof filters.district !== "string" || typeof filters.theme !== "string")) return false;
  return draft.days.every((day, index) => {
    if (!object(day) || !dateValid(day.date) || Date.parse(day.date) !== Date.parse(draft.days[0].date) + index * 86400000 || !TIME.test(day.start_time) || !TIME.test(day.arrival_by) || day.start_time >= day.arrival_by || !Array.isArray(day.stops) || !day.stops.length || day.stops.length > 8) return false;
    if (!day.stops.every((stop) => named(stop) && detailsValid(stop) && Number.isFinite(stop.visit_minutes) && stop.visit_minutes >= 0 && stop.visit_minutes <= 1440)) return false;
    const plan = draft.itinerary[index];
    return object(plan) && plan.date === day.date && plan.day === index + 1 && TIME.test(plan.finish_time) && Number.isFinite(plan.free_minutes) && plan.free_minutes >= 0 && Array.isArray(plan.schedule) && plan.schedule.length === day.stops.length && plan.schedule.every((stop, stopIndex) => named(stop) && detailsValid(stop) && stop.name === day.stops[stopIndex].name && TIME.test(stop.arrival) && stop.visit_minutes === day.stops[stopIndex].visit_minutes && (stop.travel_minutes === null || (Number.isFinite(stop.travel_minutes) && stop.travel_minutes >= 0)));
  });
}

const COURSE_FIELDS = ["id", "title", "district", "theme", "address", "latitude", "longitude", "location_source", "image", "usage_day", "holiday", "operating_hours", "usage_amount", "homepage"];
const PLACE_FIELDS = ["name", "image", "fallback_image", "image_source", "address", "latitude", "longitude", "transit", "nearest_station", "usage_day", "holiday", "operating_hours", "usage_amount", "homepage"];
const pick = (value, fields) => Object.fromEntries(fields.filter((field) => value[field] !== undefined).map((field) => [field, value[field]]));
const validTextFields = (value, fields) => fields.every((field) => value[field] === undefined || value[field] === null || typeof value[field] === "string");
function validCourse(course) {
  if (!object(course) || !["string", "number"].includes(typeof course.id) || typeof course.title !== "string" || !validTextFields(course, COURSE_FIELDS.filter((field) => !["id", "latitude", "longitude"].includes(field))) || !Array.isArray(course.place_items)) return false;
  return course.place_items.every((place) => named(place) && validTextFields(place, PLACE_FIELDS.filter((field) => !["latitude", "longitude", "nearest_station"].includes(field))) && (!place.nearest_station || (object(place.nearest_station) && typeof place.nearest_station.name === "string" && typeof place.nearest_station.line_id === "string" && Number.isFinite(place.nearest_station.distance_m))));
}
function normalizeSearch(entry, courses) {
  const filters = { district: typeof entry.district === "string" ? entry.district : "", theme: typeof entry.theme === "string" ? entry.theme : "" };
  if (!Array.isArray(courses) || !courses.every(validCourse) || entry.hasSearched !== true) return filters;
  return { ...filters, courses, hasSearched: true, activeResults: "courses", error: "", activeCourseTab: entry.activeCourseTab === "multi" ? "multi" : "single", activeMultiCourseId: courses.some((course) => course.id === entry.activeMultiCourseId) ? entry.activeMultiCourseId : courses.find((course) => course.place_items.length > 1)?.id ?? null };
}
function unpackSearches(draft) {
  const searches = {};
  for (const day of draft.days) {
    const entry = draft.daySearches?.[day.date];
    if (!object(entry)) continue;
    const courses = Array.isArray(entry.courseRefs) ? entry.courseRefs.map((index) => Number.isInteger(index) && index >= 0 ? draft.coursePool?.[index] : undefined) : entry.courses;
    searches[day.date] = normalizeSearch(entry, courses);
  }
  return searches;
}
function packSearches(draft) {
  const coursePool = [];
  const seen = new Map();
  const daySearches = {};
  for (const day of draft.days) {
    const entry = draft.daySearches?.[day.date];
    if (!object(entry)) continue;
    const normalized = normalizeSearch(entry, entry.courses);
    if (!normalized.hasSearched) { daySearches[day.date] = normalized; continue; }
    const { courses, ...state } = normalized;
    const courseRefs = courses.map((course) => {
      const compact = { ...pick(course, COURSE_FIELDS), place_items: course.place_items.map((place) => pick(place, PLACE_FIELDS)) };
      const key = JSON.stringify(compact);
      if (!seen.has(key)) { seen.set(key, coursePool.length); coursePool.push(compact); }
      return seen.get(key);
    });
    daySearches[day.date] = { ...state, courseRefs };
  }
  return { coursePool, daySearches };
}

export function readThemeDraft(storage) {
  try {
    const draft = JSON.parse((storage || window.localStorage).getItem(THEME_ITINERARY_STORAGE_KEY));
    return validThemeDraft(draft) ? { ...draft, daySearches: unpackSearches(draft) } : null;
  } catch { return null; }
}

export function saveThemeDraft(data, storage) {
  try {
    const draft = { ...data, version: 1, savedAt: new Date().toISOString() };
    if (!validThemeDraft(draft)) return false;
    (storage || window.localStorage).setItem(THEME_ITINERARY_STORAGE_KEY, JSON.stringify({ ...draft, ...packSearches(draft) }));
    return true;
  } catch { return false; }
}

export function readThemeSearchCache(storage) {
  try {
    const cached = JSON.parse((storage || window.localStorage).getItem(THEME_SEARCH_CACHE_KEY));
    if (!object(cached) || cached.version !== 1 || !object(cached.daySearches)) return {};
    const days = Object.keys(cached.daySearches).filter(dateValid).map((date) => ({ date }));
    return Object.fromEntries(Object.entries(unpackSearches({ ...cached, days })).filter(([, entry]) => entry.hasSearched));
  } catch { return {}; }
}

export function saveThemeSearchCache(daySearches, storage) {
  try {
    const days = Object.keys(daySearches).filter(dateValid).map((date) => ({ date }));
    (storage || window.localStorage).setItem(THEME_SEARCH_CACHE_KEY, JSON.stringify({ version: 1, ...packSearches({ days, daySearches }) }));
    return true;
  } catch { return false; }
}

export function clearThemeDraft(storage) {
  try {
    const target = storage || window.localStorage;
    target.removeItem(THEME_ITINERARY_STORAGE_KEY);
    target.removeItem(THEME_SEARCH_CACHE_KEY);
    return true;
  } catch { return false; }
}
