export const DEFAULT_VISIT_MINUTES = 90;
export const COURSE_TRAVEL_MINUTES = 30;
export const MEAL_BREAKS = [
  { start: 12 * 60, end: 14 * 60, name: "점심시간" },
  { start: 18 * 60, end: 19 * 60, name: "저녁시간" },
];
const clockMinutes = (value) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value || "") ? Number(value.slice(0, 2)) * 60 + Number(value.slice(3)) : NaN;
export const formatThemeTime = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

function taskStart(cursor, duration, deadline) {
  let start = cursor;
  for (const meal of MEAL_BREAKS) {
    if (start < meal.end && start + duration > meal.start) start = meal.end;
  }
  return start + duration <= deadline ? start : null;
}

// Both automatic selection and the final timetable use exactly the same rules.
export function buildThemeDaySchedule(day, stops, { fitVisits = false } = {}) {
  const start = clockMinutes(day.start_time);
  const deadline = clockMinutes(day.arrival_by);
  if (!Number.isFinite(start) || !Number.isFinite(deadline) || start >= deadline || !stops.length || stops.length > 8) return null;
  let cursor = start;
  const schedule = [];
  for (const [index, stop] of stops.entries()) {
    const travel = index ? COURSE_TRAVEL_MINUTES : 0;
    if (travel) {
      const departure = taskStart(cursor, travel, deadline);
      if (departure === null) return null;
      cursor = departure + travel;
    }
    let duration = stop.visit_minutes;
    if (!Number.isFinite(duration) || duration <= 0) return null;
    let arrival = taskStart(cursor, duration, deadline);
    // Use a one-hour visit when it fits before a meal or the end of the day.
    if (fitVisits && duration > 60) {
      const shorter = taskStart(cursor, 60, deadline);
      if (shorter !== null && (arrival === null || shorter < arrival)) {
        arrival = shorter;
        duration = 60;
      }
    }
    if (arrival === null) return null;
    schedule.push({ ...stop, arrival: formatThemeTime(arrival), visit_minutes: duration, travel_minutes: travel });
    cursor = arrival + duration;
  }
  const overlap = (from, to) => MEAL_BREAKS.reduce((sum, meal) => sum + Math.max(0, Math.min(to, meal.end) - Math.max(from, meal.start)), 0);
  return {
    schedule,
    breaks: MEAL_BREAKS.filter((meal) => meal.start < cursor && meal.end > start).map((meal) => ({ name: meal.name, start_time: formatThemeTime(Math.max(start, meal.start)), end_time: formatThemeTime(Math.min(cursor, meal.end)) })),
    finish_time: formatThemeTime(cursor),
    free_minutes: deadline - cursor - overlap(cursor, deadline),
  };
}
