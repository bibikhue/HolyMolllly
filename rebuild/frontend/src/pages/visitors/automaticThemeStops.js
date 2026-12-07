import { themePlaceDetails } from "./themePlaceDetails.js";
import { buildThemeDaySchedule, DEFAULT_VISIT_MINUTES } from "./themeSchedule.js";

export function courseThemeStops(course) {
  const places = course.place_items?.length ? course.place_items : [{ ...course, name: course.title }];
  const stops = places.map((place) => ({
    ...themePlaceDetails(place, places.length === 1 ? course : {}),
    source_course_id: course.id,
    source_course_title: course.title,
    source_course_type: places.length === 1 ? "single" : "multi",
    district: course.district || "",
    name: place.name || course.title,
    address: place.address || (places.length === 1 ? course.address : "") || "",
    latitude: place.latitude ?? (places.length === 1 ? course.latitude : undefined),
    longitude: place.longitude ?? (places.length === 1 ? course.longitude : undefined),
    visit_minutes: DEFAULT_VISIT_MINUTES,
  }));
  if (stops.some((stop) => !stop.name)) return [];
  if (places.length === 1) return !stops[0].address && ![stops[0].latitude, stops[0].longitude].every(Number.isFinite) ? [] : stops;
  const first = stops[0];
  return [{
    ...first,
    ...themePlaceDetails(course, first),
    name: course.title || places.map((place) => place.name).join(" → "),
    latitude: course.latitude ?? first.latitude,
    longitude: course.longitude ?? first.longitude,
    place_details: stops,
  }];
}

function fitStops(day, stops) {
  const plan = buildThemeDaySchedule(day, stops, { fitVisits: true });
  return plan ? stops.map((stop, index) => ({ ...stop, visit_minutes: plan.schedule[index].visit_minutes })) : null;
}

function stopDistrict(stop) {
  return stop.address.match(/([가-힣]+(?:구|군))(?=\s|$)/)?.[1] || stop.district.trim();
}

function planScore(stops) {
  const places = stops.flatMap((stop) => stop.place_details?.length ? stop.place_details : [stop]);
  const districts = places.map(stopDistrict);
  const changes = districts.slice(1).filter((district, index) => district && districts[index] && district !== districts[index]).length;
  // Preserve the coverage of a whole compound course when comparing it with
  // combinations of single courses, although it occupies just one schedule row.
  return stops.reduce((sum, stop) => sum + stop.visit_minutes * (stop.place_details?.length || 1), 0) - changes * 30;
}

// Compare complete compound routes against single-course combinations.
// Among similarly suitable plans, favour the type used on fewer trip dates.
export function chooseAutomaticStops(day, courses, { previousDays = [] } = {}) {
  const seenIds = new Set();
  const entries = courses.filter((course) => {
    const id = String(course.id);
    if (seenIds.has(id)) return false;
    seenIds.add(id);
    return true;
  }).map((course) => ({ course, stops: courseThemeStops(course) })).filter((entry) => entry.stops.length);
  const singles = entries.filter((entry) => entry.stops[0].source_course_type === "single");
  const groups = [...new Set(singles.map((entry) => stopDistrict(entry.stops[0])).filter(Boolean))]
    .sort((a, b) => singles.filter((entry) => stopDistrict(entry.stops[0]) === b).length - singles.filter((entry) => stopDistrict(entry.stops[0]) === a).length);
  const plans = [];
  for (const district of groups.length ? groups : [""]) {
    const ordered = [...singles.filter((entry) => stopDistrict(entry.stops[0]) === district), ...singles.filter((entry) => stopDistrict(entry.stops[0]) !== district)];
    let selected = [];
    for (const entry of ordered) {
      if (selected.length === 8) break;
      if (selected.some((stop) => stop.name === entry.stops[0].name)) continue;
      const fitted = fitStops(day, [...selected, ...entry.stops]);
      if (fitted) selected = fitted;
    }
    if (selected.length) plans.push({ stops: selected, type: "single", score: planScore(selected) });
  }
  for (const entry of entries.filter((item) => item.stops[0].source_course_type === "multi")) {
    const fitted = fitStops(day, entry.stops);
    if (fitted) plans.push({ stops: fitted, type: "multi", score: planScore(fitted) });
  }
  if (!plans.length) return null;
  const used = { single: 0, multi: 0 };
  for (const previous of previousDays) {
    if (!previous.stops?.length) continue;
    const type = previous.stops.some((stop) => stop.source_course_type === "multi" || stop.place_details?.length > 1) ? "multi" : "single";
    used[type] += 1;
  }
  const bestScore = Math.max(...plans.map((plan) => plan.score));
  // A type preference may cost at most one typical visit (90 minutes).
  // Much shorter or geographically scattered routes never win just for variety.
  return plans.filter((plan) => plan.score >= bestScore - DEFAULT_VISIT_MINUTES)
    .sort((a, b) => used[a.type] - used[b.type] || b.score - a.score || (a.type === b.type ? 0 : a.type === "multi" ? -1 : 1))[0].stops;
}
