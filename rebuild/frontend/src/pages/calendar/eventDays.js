// Index events by each day they overlap in the visible month and alert period.
export function getEventsByDate(events, { month, categories, start, end }) {
  const result = new Map();
  if (!start || !/^\d{4}-\d{2}$/.test(month)) return result;
  const [year, monthNumber] = month.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const firstDate = `${month}-01`;
  const lastDate = `${month}-${daysInMonth}`;
  for (const event of events) {
    if (!categories.includes(event.category)) continue;
    if (!event.start_date || !event.end_date) continue;
    const from = [firstDate, start, event.start_date].sort().at(-1);
    const until = [lastDate, end || lastDate, event.end_date].sort()[0];
    if (from > until) continue;
    for (let day = Number(from.slice(8, 10)); day <= Number(until.slice(8, 10)); day += 1) {
      const date = `${month}-${String(day).padStart(2, "0")}`;
      const dailyEvents = result.get(date) ?? [];
      dailyEvents.push(event);
      result.set(date, dailyEvents);
    }
  }
  return result;
}
