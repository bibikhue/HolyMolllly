import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import "./TripDateCalendar.css";

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function TripDateCalendar({ startDate, endDate, onChange, onPendingChange }) {
  const { t, i18n } = useTranslation();
  const [month, setMonth] = useState(() => new Date(`${startDate.slice(0, 7)}-01T12:00:00`));
  const [choosingEnd, setChoosingEnd] = useState(false);
  const headingId = useId();
  const today = dateKey(new Date());
  const locale = i18n.resolvedLanguage || i18n.language || "ko";
  const format = (value, options) => new Intl.DateTimeFormat(locale, options).format(new Date(`${value}T12:00:00`));
  const dayCount = Math.round((Date.parse(endDate) - Date.parse(startDate)) / 86400000) + 1;
  const offset = month.getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + daysInMonth) / 7) * 7 }, (_, index) => {
    const day = index - offset + 1;
    return day >= 1 && day <= daysInMonth ? new Date(month.getFullYear(), month.getMonth(), day, 12) : null;
  });

  function selectDate(value) {
    if (value < dateKey(new Date())) return;
    if (!choosingEnd) {
      onChange(value, value);
      setChoosingEnd(true);
      onPendingChange(true);
    } else {
      onChange(value < startDate ? value : startDate, value < startDate ? startDate : value);
      setChoosingEnd(false);
      onPendingChange(false);
    }
  }

  function editDate(field, value) {
    if (!value || value < dateKey(new Date()) || Number.isNaN(Date.parse(`${value}T12:00:00`))) return;
    if (field === "start") onChange(value, value > endDate ? value : endDate);
    else onChange(startDate, value < startDate ? startDate : value);
    setMonth(new Date(`${value.slice(0, 7)}-01T12:00:00`));
    setChoosingEnd(false);
    onPendingChange(false);
  }

  return (
    <div className="trip-date-picker">
      <div className="trip-date-calendar" role="group" aria-labelledby={headingId}>
        <div className="trip-date-calendar__heading">
          <button type="button" aria-label={t("이전 달")} disabled={dateKey(month).slice(0, 7) <= today.slice(0, 7)} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1, 12))}>‹</button>
          <h4 id={headingId} aria-live="polite">{new Intl.DateTimeFormat(locale, { year: "numeric", month: "long" }).format(month)}</h4>
          <button type="button" aria-label={t("다음 달")} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1, 12))}>›</button>
        </div>
        <div className="trip-date-calendar__weekdays" aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => <span key={index}>{new Intl.DateTimeFormat(locale, { weekday: "short" }).format(new Date(2026, 11, 6 + index))}</span>)}
        </div>
        <div className="trip-date-calendar__days">
          {cells.map((date, index) => {
            if (!date) return <span key={`empty-${index}`} />;
            const value = dateKey(date);
            const isStart = value === startDate;
            const isEnd = value === endDate;
            const inRange = value >= startDate && value <= endDate;
            const label = format(value, { year: "numeric", month: "long", day: "numeric", weekday: "long" });
            return <div key={value} className={`trip-date-calendar__cell${inRange ? " is-in-range" : ""}${isStart ? " is-start" : ""}${isEnd ? " is-end" : ""}`}>
              <button type="button" data-date={value} aria-label={label} aria-pressed={inRange} aria-current={value === today ? "date" : undefined} disabled={value < today} onClick={() => selectDate(value)}>{date.getDate()}</button>
            </div>;
          })}
        </div>
      </div>
      <div className="trip-date-picker__details">
        <div className="trip-date-picker__inputs">
          <label><span>{t("출발일자")}</span><input type="date" min={today} value={startDate} onChange={(event) => editDate("start", event.target.value)} /></label>
          <label><span>{t("도착일자")}</span><input type="date" value={endDate} min={startDate > today ? startDate : today} onChange={(event) => editDate("end", event.target.value)} /></label>
        </div>
      <div className="trip-date-picker__summary" aria-live="polite" aria-atomic="true">
        <span>{t("여행 기간")}</span>
        <strong>{format(startDate, { month: "long", day: "numeric" })}{startDate !== endDate && ` ~ ${format(endDate, { month: "long", day: "numeric" })}`}</strong>
        <span className="trip-date-picker__duration">{choosingEnd ? t("마지막 날 선택 중") : dayCount === 1 ? t("당일 여행") : t("{{nights}}박 {{days}}일", { nights: dayCount - 1, days: dayCount })}</span>
      </div>
      </div>
    </div>
  );
}
