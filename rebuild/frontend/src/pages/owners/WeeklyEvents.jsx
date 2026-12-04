import { useTranslation } from "react-i18next";
import { useEffect, useMemo, useRef, useState } from "react";
import { sendWeeklyEventTestEmail, registerWeeklyEventSubscription, cancelWeeklyEventSubscription } from "../../apis/owners.js";
import { getCalendarEvents } from "../calendar/events.js";
import { EVENT_CATEGORIES, getEventCategory } from "../calendar/eventCategories.js";
import HolidayCountrySelect from "../calendar/HolidayCountrySelect";
import { getEventsByDate } from "../calendar/eventDays.js";
import "./OwnersLayout.css";
import "./WeeklyEvents.css";

const EMPTY_EVENTS = [];
const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];
const dateString = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function Icon({ name }) {
  const paths = {
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 11h18" /></>,
    tag: <><path d="M20 13 13 20a2 2 0 0 1-3 0l-7-7V3h10l7 7a2 2 0 0 1 0 3Z" /><circle cx="7.5" cy="7.5" r="1" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    location: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
    external: <><path d="M14 3h7v7M21 3 10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    plus: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8m-4-4h8" /></>,
    bell: <><path d="m3 3 18 18M6 6a6 6 0 0 0 0 6c0 5-3 5-3 5h14M10 4a6 6 0 0 1 8 6v3M10 21h4" /></>,
    send: <><path d="m21 3-7 18-4-7-7-4 18-7ZM10 14 21 3" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function EventAgenda({ selectedEvents, selectedDateLabel, calendarLoading, calendarError }) {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(selectedEvents.length / 3));
  const page = Math.min(currentPage, pageCount);
  const visibleEvents = selectedEvents.slice((page - 1) * 3, page * 3);
  return (
          <section className="weekly-events__agenda" aria-live="polite">
            <div className="weekly-events__agenda-heading"><h3>{selectedDateLabel}</h3><span>{t("일정 {{count}}건", { count: selectedEvents.length })}</span></div>
            {calendarLoading ? <p className="weekly-events__agenda-message" role="status">{t("일정을 불러오는 중입니다.")}</p> : calendarError ? <p className="weekly-events__agenda-message" role="alert">{t(calendarError)}</p> : selectedEvents.length === 0 ? (
              <p className="weekly-events__agenda-message">{t("선택한 날짜에 알림 대상 일정이 없습니다.")}</p>
            ) : (
              <>
              <ul className="weekly-events__event-list">
                {visibleEvents.map((event, index) => {
                  const category = getEventCategory(event.category);
                  const place = event.place_nm?.trim();
                  return <li key={`${event.event_id}-${event.start_date}-${index}`}>
                    <div className="weekly-events__event-heading">
                      <span className="weekly-events__event-category" style={{ color: category?.color }}>{t(category?.label ?? event.event_type_nm)}</span>
                      <strong>{event.event_nm}</strong>
                    </div>
                    <div className="weekly-events__event-meta">
                      <span>{event.start_date === event.end_date ? event.start_date : `${event.start_date} ~ ${event.end_date}`}</span>
                      {event.event_time && <span>{event.event_time}</span>}
                    {event.category !== "holiday" && <div className={`weekly-events__event-location${place ? "" : " is-empty"}`}>
                      <Icon name="location" />
                      <span>{place || t("장소 정보 없음")}</span>
                      {place && <a href={`https://map.naver.com/p/search/${encodeURIComponent(place)}`} target="_blank" rel="noopener noreferrer" aria-label={`${t("지도 보기")}: ${place} (${t("새 창")})`}>{t("지도 보기")}<Icon name="external" /></a>}
                    </div>}
                    </div>
                  </li>;
                })}
              </ul>
              {pageCount > 1 && <nav className="weekly-events__pagination" aria-label={t("행사 일정 페이지")}>
                <button type="button" disabled={page === 1} onClick={() => setCurrentPage(page - 1)} aria-label={t("이전 페이지")}>‹</button>
                <span aria-live="polite">{page} / {pageCount}</span>
                <button type="button" disabled={page === pageCount} onClick={() => setCurrentPage(page + 1)} aria-label={t("다음 페이지")}>›</button>
              </nav>}
              </>
            )}
          </section>
  );
}

export default function WeeklyEvents() {
  const { t, i18n } = useTranslation();
  const weekdayLabel = (day) => new Intl.DateTimeFormat(i18n.resolvedLanguage, { weekday: "short" }).format(new Date(2023, 0, 1 + ["일", "월", "화", "수", "목", "금", "토"].indexOf(day)));
  const [today] = useState(() => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date()));
  const [start, setStart] = useState(today);
  const [end, setEnd] = useState(() => {
    const date = new Date(`${today}T12:00:00`);
    date.setDate(date.getDate() + 6);
    return dateString(date);
  });
  const [ongoing, setOngoing] = useState(true);
  const [types, setTypes] = useState(() => EVENT_CATEGORIES.map((category) => category.id));
  const [holidayCountry, setHolidayCountry] = useState("ALL");
  const [days, setDays] = useState(["월"]);
  const [sendTime, setSendTime] = useState("09:00");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [saving, setSaving] = useState(null);
  const [mailStatus, setMailStatus] = useState(null);
  const emailRef = useRef(null);
  const [month, setMonth] = useState(() => today.slice(0, 7));
  const [selectedDate, setSelectedDate] = useState(today);
  const [calendarResult, setCalendarResult] = useState(null);
  const [calendarFailure, setCalendarFailure] = useState(null);
  const [year, monthNumber] = month.split("-").map(Number);
  const calendarKey = `${month}:${holidayCountry}`;
  const firstWeekday = new Date(year, monthNumber - 1, 1).getDay();
  const daysInMonth = new Date(year, monthNumber, 0).getDate();
  const toggle = (value, values, setter) => setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  const moveMonth = (offset) => {
    const next = dateString(new Date(year, monthNumber - 1 + offset, 1));
    setMonth(next.slice(0, 7));
    setSelectedDate(next);
  };
  const calendarEvents = calendarResult?.key === calendarKey ? calendarResult.events : EMPTY_EVENTS;
  const calendarError = calendarFailure?.key === calendarKey ? calendarFailure.message : "";
  const calendarLoading = calendarResult?.key !== calendarKey && !calendarError;
  useEffect(() => {
    const controller = new AbortController();
    getCalendarEvents(year, monthNumber, controller.signal, holidayCountry)
      .then((events) => {
        if (!controller.signal.aborted) {
          setCalendarResult({ key: calendarKey, events });
          setCalendarFailure(null);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setCalendarFailure({ key: calendarKey, message: "일정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요." });
      });
    return () => controller.abort();
  }, [year, monthNumber, calendarKey, holidayCountry]);
  const eventsByDate = useMemo(() => getEventsByDate(calendarEvents, {
    month, categories: [...types, "holiday"], start: `${month}-01`, end: null,
  }), [calendarEvents, month, types]);
  const selectedEvents = eventsByDate.get(selectedDate) ?? EMPTY_EVENTS;
  const selectedDateLabel = new Intl.DateTimeFormat(i18n.resolvedLanguage, { dateStyle: "full" }).format(new Date(`${selectedDate}T12:00:00`));
  async function sendTestMail() {
    if (sending || saving || !emailRef.current.reportValidity()) return;
    setSending(true);
    setMailStatus(null);
    try {
      const response = await sendWeeklyEventTestEmail(email.trim());
      setMailStatus({ type: "success", message: response.data.message });
    } catch (error) {
      setMailStatus({ type: "error", message: error.response?.data?.message || "테스트 메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요." });
    } finally {
      setSending(false);
    }
  }

  async function saveSubscription(action) {
    if (sending || saving || !emailRef.current.reportValidity()) return;
    if (action === "register") {
      const error = !start || (!ongoing && !end) ? "알림 기간을 올바르게 선택해 주세요."
        : !ongoing && end < start ? "종료일은 시작일 이후로 선택해 주세요."
        : !ongoing && end < today ? "알림 종료일은 오늘 이후로 선택해 주세요."
        : days.length === 0 ? "발송 요일을 하나 이상 선택해 주세요." : null;
      if (error) {
        setMailStatus({ type: "error", message: error });
        return;
      }
    }
    setSaving(action);
    setMailStatus(null);
    try {
      const response = action === "register"
        ? await registerWeeklyEventSubscription({ email: email.trim(), start_date: start,
          end_date: ongoing ? null : end, categories: types, holiday_country: holidayCountry,
          weekdays: days.map((day) => WEEKDAYS.indexOf(day)), send_time: sendTime })
        : await cancelWeeklyEventSubscription(email.trim());
      setMailStatus({ type: "success", message: response.data.message });
    } catch (error) {
      setMailStatus({ type: "error", message: error.response?.data?.message || "알림 설정을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요." });
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="weekly-events-layout owners-layout">
    <section className="weekly-events" aria-labelledby="weekly-events-title">
      <header className="weekly-events__intro">
          <div className="weekly-events__heading"><Icon name="calendar" /><h1 id="weekly-events-title">{t("주간 행사 일정 알림")}</h1></div>
          <p>{t("관심 있는 부산 행사 소식을 원하는 요일에 이메일로 받아보세요.")}</p>
      </header>
      <div className="weekly-events__schedule">
        <h2 className="weekly-events__section-title">{t("행사 일정")}</h2>
        <div className="weekly-events__calendar" aria-label={t("알림 기간 달력")} aria-busy={calendarLoading}>
          <div className="weekly-events__month"><button type="button" aria-label={t("이전 달")} onClick={() => moveMonth(-1)}>‹</button><h2>{t("monthYear", { year, month: monthNumber })}</h2><button type="button" aria-label={t("다음 달")} onClick={() => moveMonth(1)}>›</button><button type="button" className="weekly-events__today" onClick={() => { setMonth(today.slice(0, 7)); setSelectedDate(today); }}>{t("오늘")}</button></div>
          <div className="weekly-events__calendar-grid">
            {["일", "월", "화", "수", "목", "금", "토"].map((day, index) => <span className={`weekly-events__weekday ${index === 0 ? "is-sunday" : index === 6 ? "is-saturday" : ""}`} key={day}>{weekdayLabel(day)}</span>)}
            {Array.from({ length: 42 }, (_, index) => {
              const day = index - firstWeekday + 1;
              if (day < 1 || day > daysInMonth) return <span key={index} />;
              const date = `${month}-${String(day).padStart(2, "0")}`;
              const count = eventsByDate.get(date)?.length ?? 0;
              const holidayNames = (eventsByDate.get(date) || []).filter(event => event.category === "holiday").map(event => event.event_nm);
              const inPeriod = !!start && date >= start && (ongoing || (!!end && date <= end));
              return <button key={index} type="button" aria-label={`${new Intl.DateTimeFormat(i18n.resolvedLanguage, { dateStyle: "full" }).format(new Date(year, monthNumber - 1, day))}, ${t("일정 {{count}}건", { count })}`} aria-pressed={date === selectedDate} aria-current={date === today ? "date" : undefined}
                className={`${index % 7 === 0 ? "is-sunday" : index % 7 === 6 ? "is-saturday" : ""} ${inPeriod ? "is-in-period" : ""} ${date === selectedDate ? "is-selected" : ""}`}
                title={holidayNames.join("\n")} onClick={() => setSelectedDate(date)}><span>{day}</span><small className={`weekly-events__event-count${count === 0 ? " is-empty" : ""}`} aria-hidden={count === 0}>{t("일정 {{count}}건", { count })}</small>{holidayNames.length > 0 && <small className="weekly-events__holiday-badge">{t("공휴일")}</small>}{date === today && <span className="weekly-events__today-dot" />}</button>;
            })}
          </div>
          <EventAgenda key={JSON.stringify([selectedDate, start, ongoing ? null : end, [...types].sort(), holidayCountry])}
            selectedEvents={selectedEvents} selectedDateLabel={selectedDateLabel}
            calendarLoading={calendarLoading} calendarError={calendarError} />
        </div>
      </div>
      <section className="weekly-events__settings" aria-labelledby="weekly-events-settings-title">
        <header className="weekly-events__settings-intro"><h2 id="weekly-events-settings-title">{t("발송 설정")}</h2></header>
        <div className="weekly-events__target-settings">
        <fieldset className="weekly-events__period">
          <legend className="weekly-events__field-title"><Icon name="calendar" /><span>{t("알림 기간")}</span></legend>
          <div className="weekly-events__date-row">
            <label><span>{t("시작일")}</span><input aria-label={t("알림 시작일")} type="date" value={start} required onChange={(event) => { setStart(event.target.value); if (event.target.value) { setMonth(event.target.value.slice(0, 7)); setSelectedDate(event.target.value); } }} /></label>
            <span className="weekly-events__date-divider">~</span>
            <label><span>{t("종료일")}</span><input aria-label={t("알림 종료일")} type="date" value={end} min={start} required disabled={ongoing} onChange={(event) => setEnd(event.target.value)} /></label>
            <label className="weekly-events__check weekly-events__ongoing"><input type="checkbox" checked={ongoing} onChange={(event) => setOngoing(event.target.checked)} />{t("종료일 없이 계속 받기")}</label>
          </div>
          {!ongoing && start > end && <p role="alert">{t("종료일은 시작일 이후로 선택해 주세요.")}</p>}
        </fieldset>
        <fieldset className="weekly-events__types">
          <legend className="weekly-events__field-title"><Icon name="tag" /><span>{t("행사 유형")}</span></legend>
          <div className="weekly-events__type-options"><HolidayCountrySelect value={holidayCountry} onChange={setHolidayCountry} />{EVENT_CATEGORIES.map((category) => <label className="weekly-events__check" key={category.id}><input type="checkbox" checked={types.includes(category.id)} onChange={() => toggle(category.id, types, setTypes)} /><i className="weekly-events__category-dot" style={{ backgroundColor: category.color }} />{t(category.label)}</label>)}</div>
        </fieldset>
        </div>
        <div className="weekly-events__delivery">
          <fieldset className="weekly-events__field"><legend className="weekly-events__field-title"><Icon name="calendar" /><span>{t("발송 요일")}</span></legend>
            <div className="weekly-events__days">{WEEKDAYS.map((day) => <label className="weekly-events__check" key={day}><input type="checkbox" checked={days.includes(day)} onChange={() => toggle(day, days, setDays)} />{weekdayLabel(day)}</label>)}</div>
          </fieldset>
          <div className="weekly-events__field"><label className="weekly-events__field-title" htmlFor="weekly-events-send-time"><Icon name="clock" /><span>{t("발송 시간")}</span></label>
            <select id="weekly-events-send-time" value={sendTime} onChange={(event) => setSendTime(event.target.value)}>{Array.from({ length: 24 }, (_, hour) => <option key={hour} value={`${String(hour).padStart(2, "0")}:00`}>{String(hour).padStart(2, "0")}:00</option>)}</select>
            <p className="weekly-events__subtle">{t("한국 시간 기준")}</p>
          </div>
        </div>
        <div className="weekly-events__email"><label className="weekly-events__field-title" htmlFor="weekly-events-email"><Icon name="mail" /><span>{t("이메일")}</span></label><input ref={emailRef} id="weekly-events-email" type="email" required maxLength={254} autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setMailStatus(null); }} placeholder={t("이메일 주소를 입력해 주세요")} /></div>
        <div className="weekly-events__actions">
          <div className="weekly-events__action-row">
            <button type="button" className="weekly-events__primary" onClick={() => saveSubscription("register")} disabled={sending || !!saving} aria-busy={saving === "register"}><Icon name="plus" />{t(saving === "register" ? "등록 중…" : "알림 등록")}</button>
            <button type="button" onClick={() => saveSubscription("cancel")} disabled={sending || !!saving} aria-busy={saving === "cancel"}><Icon name="bell" />{t(saving === "cancel" ? "해지 중…" : "알림 해지")}</button>
            <button type="button" onClick={sendTestMail} disabled={sending || !!saving} aria-busy={sending}><Icon name="send" />{t(sending ? "전송 중…" : "테스트 전송")}</button>
          </div>
          {mailStatus && <p className={`weekly-events__mail-status weekly-events__mail-status--${mailStatus.type}`} role={mailStatus.type === "error" ? "alert" : "status"}>{t(mailStatus.message)}</p>}
        </div>
      </section>
    </section>
    </div>
  );
}
