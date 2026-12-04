import { publicApi } from "../../apis/request";

export async function getCalendarEvents(year, month, signal, holidayCountry) {
  const { data } = await publicApi.get("/calendar/events", {
    params: { year, month, holiday_country: holidayCountry },
    signal,
  });
  return data.events;
}
