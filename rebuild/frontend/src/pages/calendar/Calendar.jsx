import { useEffect, useMemo, useState } from "react";
import LoadingSpinner from "../../components/LoadingSpinner";
import { getCalendarEvents } from "./events";
import { EVENT_CATEGORIES as CATEGORIES } from "./eventCategories.js";
import VisitorTrendPanel from "./VisitorTrendPanel";
import "./Calendar.css";

const EMPTY_EVENTS = [];
const EVENTS_PER_PAGE = 6;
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
  const [eventPage, setEventPage] = useState(1);
  const [enabledCategories, setEnabledCategories] = useState(() => CATEGORIES.map(({ id }) => id));
  const [result, setResult] = useState(null);
  const [failure, setFailure] = useState(null);
  const monthKey = `${visibleMonth.year}-${String(visibleMonth.month).padStart(2, "0")}`;
  const events = result?.monthKey === monthKey ? result.events : EMPTY_EVENTS;
  const loading = result?.monthKey !== monthKey && failure?.monthKey !== monthKey;
  const error = failure?.monthKey === monthKey ? failure.message : "";

  useEffect(() => {
    const controller = new AbortController();
    getCalendarEvents(visibleMonth.year, visibleMonth.month, controller.signal)
      .then((monthEvents) => setResult({ monthKey, events: monthEvents }))
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setFailure({
            monthKey,
            message: requestError.response?.data?.detail || "일정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
          });
        }
      });
    return () => controller.abort();
  }, [visibleMonth, monthKey]);

  const visibleEvents = useMemo(
    () => events.filter((event) => enabledCategories.includes(event.category)),
    [events, enabledCategories],
  );
  const selectedEvents = useMemo(
    () => visibleEvents.filter((event) => event.start_date <= selectedDate && event.end_date >= selectedDate),
    [visibleEvents, selectedDate],
  );
  const eventPageCount = Math.ceil(selectedEvents.length / EVENTS_PER_PAGE);
  const pageEvents = selectedEvents.slice((eventPage - 1) * EVENTS_PER_PAGE, eventPage * EVENTS_PER_PAGE);
  const firstWeekday = new Date(visibleMonth.year, visibleMonth.month - 1, 1).getDay();
  const daysInMonth = new Date(visibleMonth.year, visibleMonth.month, 0).getDate();
  const cells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

  const toggleCategory = (category) => {
    setEventPage(1);
    setEnabledCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  };

  const selectDate = (date) => {
    setSelectedDate(date);
    setEventPage(1);
  };

  const changeMonth = (amount) => {
    const next = shiftMonth(visibleMonth.year, visibleMonth.month, amount);
    setVisibleMonth(next);
    selectDate(dateKey(next.year, next.month, 1));
  };

  const eventCountByDate = new Map();
  visibleEvents.forEach((event) => {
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
      <header className="calendar-page__header">
        <div><p>부산 행사 일정</p><h1>통합 캘린더</h1></div>
        <span>{formatMonth(visibleMonth.year, visibleMonth.month)} 일정</span>
      </header>

      <div className="calendar-layout">
      <section className="calendar-card" aria-label="월간 행사 달력">
        <div className="calendar-toolbar">
          <div className="calendar-toolbar__month">
            <button type="button" aria-label="이전 달" onClick={() => changeMonth(-1)}>‹</button>
            <h2>{formatMonth(visibleMonth.year, visibleMonth.month)}</h2>
            <button type="button" aria-label="다음 달" onClick={() => changeMonth(1)}>›</button>
            <button type="button" className="calendar-toolbar__today" onClick={() => { setVisibleMonth({ year, month }); selectDate(today); }}>오늘</button>
          </div>
          <fieldset className="calendar-filters" aria-label="일정 종류 필터">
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
            return (
              <button type="button" role="gridcell" aria-pressed={date === selectedDate} aria-current={date === today ? "date" : undefined}
                className={`calendar-grid__day ${index % 7 === 0 ? "is-sunday" : index % 7 === 6 ? "is-saturday" : ""} ${date === selectedDate ? "is-selected" : ""} ${date === today ? "is-today" : ""}`}
                key={date} onClick={() => selectDate(date)}>
                <span>{day}</span>
                {count > 0 && <span className="calendar-grid__event-count">일정 {count}건</span>}
              </button>
            );
          })}
        </div>
        <div className="calendar-agenda" aria-live="polite">
          <div className="calendar-agenda__heading"><h2>{formatDate(selectedDate)}</h2><span>{selectedEvents.length}건</span></div>
          {loading ? <LoadingSpinner label="일정을 불러오는 중입니다." /> : error ? <p className="calendar-agenda__message" role="alert">{error}</p> : selectedEvents.length === 0 ? <p className="calendar-agenda__message">선택한 날짜에 등록된 일정이 없습니다.</p> : (
            <>
              <ul className="calendar-event-list">
                {pageEvents.map((event, index) => {
                  const category = CATEGORIES.find(({ id }) => id === event.category);
                  return <li className="calendar-event" key={`${event.event_id}-${event.start_date}-${index}`} style={{ "--event-color": category?.color }}>
                    <span className="calendar-event__category">{category?.label || event.event_type_nm}</span>
                    <strong>{event.event_nm}</strong>
                    <span>{event.start_date === event.end_date ? event.start_date : `${event.start_date} ~ ${event.end_date}`}</span>
                    {event.event_time && <span>{event.event_time}</span>}
                    {event.place_nm && <span>{event.place_nm}</span>}
                  </li>;
                })}
              </ul>
              {eventPageCount > 1 && (
                <nav className="calendar-agenda__pagination" aria-label="선택한 날짜 행사 페이지">
                  <button type="button" onClick={() => setEventPage((current) => Math.max(1, current - 1))} disabled={eventPage === 1}>이전</button>
                  <span aria-live="polite">{eventPage} / {eventPageCount}페이지</span>
                  <button type="button" onClick={() => setEventPage((current) => Math.min(eventPageCount, current + 1))} disabled={eventPage === eventPageCount}>다음</button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
      <VisitorTrendPanel />
      </div>
    </article>
  );
}
