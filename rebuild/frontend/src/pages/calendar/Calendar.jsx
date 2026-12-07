import { useEffect, useMemo, useState } from "react";
import LoadingSpinner from "../../components/LoadingSpinner";
import PageHeading from "../../components/PageHeading";
import { getCalendarEvents } from "./events";
import { EVENT_CATEGORIES as CATEGORIES, getEventCategory } from "./eventCategories.js";
import HolidayCountrySelect from "./HolidayCountrySelect";
import VisitorTrendPanel from "./VisitorTrendPanel";
import CalendarDateNumber from "./CalendarDateNumber";
import "./Calendar.css";

const EMPTY_EVENTS = [];
const EVENTS_PER_PAGE = 4;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const dateKey = (year, month, day) => `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
const todayKey = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date());

function shiftMonth(year, month, amount) {
  const date = new Date(year, month - 1 + amount, 1);
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

function formatMonth(year, month) {
  return new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" }).format(new Date(year, month - 1, 1));
}

function formatDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "full" }).format(new Date(year, month - 1, day));
}

export default function Calendar() {
  const today = todayKey();
  const [year, month] = today.split("-").map(Number);
  const [visibleMonth, setVisibleMonth] = useState({ year, month });
  const [selectedDate, setSelectedDate] = useState(today);
  const [agendaPage, setAgendaPage] = useState(0);
  const [enabledCategories, setEnabledCategories] = useState(() => CATEGORIES.map(({ id }) => id));
  const [holidayCountry, setHolidayCountry] = useState("ALL");
  const [result, setResult] = useState(null);
  const [failure, setFailure] = useState(null);
  const monthKey = `${visibleMonth.year}-${String(visibleMonth.month).padStart(2, "0")}`;
  const queryKey = `${monthKey}:${holidayCountry}`;
  const events = result?.key === queryKey ? result.events : EMPTY_EVENTS;
  const loading = result?.key !== queryKey && failure?.key !== queryKey;
  const error = failure?.key === queryKey ? failure.message : "";

  useEffect(() => {
    const controller = new AbortController();
    getCalendarEvents(visibleMonth.year, visibleMonth.month, controller.signal, holidayCountry)
      .then((monthEvents) => { if (!controller.signal.aborted) setResult({ key: queryKey, events: monthEvents }); })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setFailure({
            key: queryKey,
            message: requestError.response?.data?.detail || "일정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
          });
        }
      });
    return () => controller.abort();
  }, [visibleMonth, queryKey, holidayCountry]);

  const visibleEvents = useMemo(
    () => events.filter((event) => event.category === "holiday" || enabledCategories.includes(event.category)),
    [events, enabledCategories],
  );
  const selectedEvents = useMemo(
    () => visibleEvents.filter((event) => event.start_date <= selectedDate && event.end_date >= selectedDate),
    [visibleEvents, selectedDate],
  );
  const agendaPageCount = Math.ceil(selectedEvents.length / EVENTS_PER_PAGE);
  const pagedEvents = selectedEvents.slice(agendaPage * EVENTS_PER_PAGE, (agendaPage + 1) * EVENTS_PER_PAGE);
  const firstWeekday = new Date(visibleMonth.year, visibleMonth.month - 1, 1).getDay();
  const daysInMonth = new Date(visibleMonth.year, visibleMonth.month, 0).getDate();
  const cells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

  const toggleCategory = (category) => {
    setEnabledCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  };

  const changeMonth = (amount) => {
    const next = shiftMonth(visibleMonth.year, visibleMonth.month, amount);
    setVisibleMonth(next);
    setSelectedDate(dateKey(next.year, next.month, 1));
  };

  const eventCountByDate = new Map();
  const holidaysByDate = new Map();
  visibleEvents.forEach((event) => {
    if (event.category === "holiday") {
      const names = holidaysByDate.get(event.start_date) || [];
      holidaysByDate.set(event.start_date, [...names, event.event_nm]);
    }
    const [startYear, startMonth, startDay] = event.start_date.split("-").map(Number);
    const [endYear, endMonth, endDay] = event.end_date.split("-").map(Number);
    const start = Math.max(1, startYear === visibleMonth.year && startMonth === visibleMonth.month ? startDay : 1);
    const end = Math.min(daysInMonth, endYear === visibleMonth.year && endMonth === visibleMonth.month ? endDay : daysInMonth);
    for (let day = start; day <= end; day += 1) {
      const key = dateKey(visibleMonth.year, visibleMonth.month, day);
      eventCountByDate.set(key, (eventCountByDate.get(key) || 0) + 1);
    }
  });

  return (
    <article className="calendar-page">
      <PageHeading eyebrow="BUSAN EVENTS" title="통합 캘린더" />

      <div className="calendar-layout">
      <section className="calendar-card" aria-label="월간 행사 달력">
        <div className="calendar-toolbar">
          <div className="calendar-toolbar__month">
            <button type="button" aria-label="이전 달" onClick={() => { changeMonth(-1); setAgendaPage(0); }}>‹</button>
            <h2>{formatMonth(visibleMonth.year, visibleMonth.month)}</h2>
            <button type="button" aria-label="다음 달" onClick={() => { changeMonth(1); setAgendaPage(0); }}>›</button>
            <button type="button" className="calendar-toolbar__today" onClick={() => { setVisibleMonth({ year, month }); setSelectedDate(today); setAgendaPage(0); }}>오늘</button>
          </div>
          <fieldset className="calendar-filters" aria-label="일정 종류 필터">
            <HolidayCountrySelect value={holidayCountry} onChange={setHolidayCountry} />
            {CATEGORIES.map((category) => (
              <label key={category.id}>
                <input type="checkbox" checked={enabledCategories.includes(category.id)} onChange={() => toggleCategory(category.id)} />
                <i style={{ "--event-color": category.color }} />{category.label}
              </label>
            ))}
          </fieldset>
        </div>

        <div className="calendar-grid" role="grid" aria-label={formatMonth(visibleMonth.year, visibleMonth.month)}>
          {WEEKDAYS.map((day, index) => <div className={`calendar-grid__weekday ${index === 0 ? "is-sunday" : index === 6 ? "is-saturday" : ""}`} role="columnheader" key={day}>{day}</div>)}
          {Array.from({ length: cells }, (_, index) => {
            const day = index - firstWeekday + 1;
            if (day < 1 || day > daysInMonth) return <div className="calendar-grid__empty" role="gridcell" key={`empty-${index}`} />;
            const date = dateKey(visibleMonth.year, visibleMonth.month, day);
            const count = eventCountByDate.get(date) || 0;
            const holidayNames = holidaysByDate.get(date) || [];
            return (
              <button type="button" role="gridcell" aria-pressed={date === selectedDate} aria-current={date === today ? "date" : undefined}
                className={`calendar-grid__day ${index % 7 === 0 ? "is-sunday" : index % 7 === 6 ? "is-saturday" : ""} ${holidayNames.length ? "is-holiday" : ""} ${date === selectedDate ? "is-selected" : ""} ${date === today ? "is-today" : ""}`}
                key={date} onClick={() => { setSelectedDate(date); setAgendaPage(0); }}>
                <CalendarDateNumber day={day} />
                {count > 0 && <span className="calendar-grid__event-count">일정 {count}건</span>}
                {holidayNames.length > 0 && <span className="calendar-grid__holiday" title={holidayNames.join("\n")}>공휴일</span>}
              </button>
            );
          })}
        </div>
        <div className="calendar-agenda" aria-live="polite">
          <div className="calendar-agenda__heading"><h2>{formatDate(selectedDate)}</h2><span>{selectedEvents.length}건</span></div>
          {loading ? <LoadingSpinner label="일정을 불러오는 중입니다." /> : error ? <p className="calendar-agenda__message" role="alert">{error}</p> : selectedEvents.length === 0 ? <p className="calendar-agenda__message">선택한 날짜에 등록된 일정이 없습니다.</p> : (
            <ul className="calendar-event-list">
              {pagedEvents.map((event, index) => {
                const category = getEventCategory(event.category);
                return <li className="calendar-event" key={`${event.event_id}-${event.start_date}-${index}`} style={{ "--event-color": category?.color }}>
                  <span className="calendar-event__category">{category?.label || event.event_type_nm}</span>
                  <strong>{event.event_nm}</strong>
                  <span>{event.start_date === event.end_date ? event.start_date : `${event.start_date} ~ ${event.end_date}`}</span>
                  {event.event_time && <span>{event.event_time}</span>}
                  {event.place_nm && <span>{event.place_nm}</span>}
                </li>;
              })}
            </ul>
          )}
          {!loading && !error && agendaPageCount > 1 && (
            <nav className="calendar-agenda__pagination" aria-label="행사 목록 페이지">
              <button type="button" onClick={() => setAgendaPage((page) => Math.max(0, page - 1))} disabled={agendaPage === 0}>이전</button>
              <span>{agendaPage + 1} / {agendaPageCount}</span>
              <button type="button" onClick={() => setAgendaPage((page) => Math.min(agendaPageCount - 1, page + 1))} disabled={agendaPage >= agendaPageCount - 1}>다음</button>
            </nav>
          )}
        </div>
      </section>
      <VisitorTrendPanel />
      </div>
    </article>
  );
}
