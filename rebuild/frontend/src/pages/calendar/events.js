import { publicApi } from "../../apis/request";

export async function getCalendarEvents(year, month, signal) {
  const { data } = await publicApi.get("/calendar/events", {
    params: { year, month },
    signal,
  });
  return data.events;
}
