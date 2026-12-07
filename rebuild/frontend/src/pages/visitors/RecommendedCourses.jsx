import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { publicApi } from "../../apis/request.js";
import { PATHS } from "../../constants/paths";
import "./RecommendedCourses.css";

function getRequestError(error, fallback) {
  return error.response?.data?.detail || error.response?.data?.message || fallback;
}

const SERVICE_DAYS = ["평일", "토요일", "일요일", "공휴일"];
const WALK_BANDS = [
  { max_distance_m: 500, minutes: 5 },
  { max_distance_m: 1000, minutes: 10 },
  { max_distance_m: null, minutes: 20 },
];

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function serviceDayFor(date) {
  const weekday = new Date(`${date}T12:00:00`).getDay();
  return weekday === 0 ? "일요일" : weekday === 6 ? "토요일" : "평일";
}

function createDay(date = localDateString(), startAddress = "") {
  return {
    date,
    service_day: serviceDayFor(date),
    start_time: "09:00",
    arrival_by: "18:00",
    start: { name: "출발지", address: startAddress },
    end: { name: "도착지", address: "" },
    stops: [],
  };
}

function createThemeDay(date = localDateString()) {
  return { date, start_time: "09:00", arrival_by: "18:00", stops: [] };
}

function seasonForDate(value) {
  const month = Number(value?.slice(5, 7));
  if (month >= 3 && month <= 5) return "봄";
  if (month >= 6 && month <= 8) return "여름";
  if (month >= 9 && month <= 11) return "가을";
  if (month === 12 || month === 1 || month === 2) return "겨울";
  return "계절 정보 없음";
}

function estimateThemeTravelMinutes(from, to) {
  if (![from?.latitude, from?.longitude, to?.latitude, to?.longitude].every(Number.isFinite)) return null;
  const radians = (value) => value * Math.PI / 180;
  const lat1 = radians(from.latitude);
  const lat2 = radians(to.latitude);
  const deltaLat = lat2 - lat1;
  const deltaLon = radians(to.longitude - from.longitude);
  const a = Math.sin(deltaLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;
  const straightKm = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.ceil(straightKm * 1.3 / 4 * 60);
}

function CoursePlaceCard({ courseId, place, index, t }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasImage, setHasImage] = useState(Boolean(place.image));

  return (
    <li className="course-place-card">
      <button
        className="course-place-card__image-button"
        type="button"
        aria-label={t("장소 정보 열기: {{name}}", { name: place.name })}
        aria-expanded={isOpen}
        aria-controls={`place-info-${courseId}-${index}`}
        onClick={() => setIsOpen((value) => !value)}
      >
        {place.image && hasImage && (
          <img src={place.image} alt={place.name} loading="lazy" onError={() => setHasImage(false)} />
        )}
      </button>
      <strong className="course-place-card__name">{index + 1}. {place.name}</strong>
      <div className="course-place-card__details" id={`place-info-${courseId}-${index}`} hidden={!isOpen}>
          {place.address && <p><strong>{t("주소")}</strong> {place.address}</p>}
          {place.transit && <p><strong>{t("교통 안내")}</strong> {place.transit}</p>}
          {place.nearest_station && (
            <p><strong>{t("가까운 지하철역")}</strong> {place.nearest_station.name}역 · {t("{{line}}호선", { line: place.nearest_station.line_id.replace("L", "") })} · {t("직선거리 약 {{count}}m", { count: place.nearest_station.distance_m })}</p>
          )}
          {(place.usage_day || place.operating_hours) && (
            <p><strong>{t("운영 시간")}</strong> {[place.usage_day, place.operating_hours].filter(Boolean).join(" · ")}</p>
          )}
          {place.homepage && <a href={place.homepage} target="_blank" rel="noreferrer">{t("홈페이지 열기")} ↗</a>}
          {!place.address && !place.transit && !place.nearest_station && !place.operating_hours && !place.usage_day && !place.homepage && (
            <p>{t("상세 위치 정보를 찾지 못했습니다.")}</p>
          )}
      </div>
    </li>
  );
}

function VisitorsRecommendedCourses() {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const isTransitTab = searchParams.get("tab") === "transit";
  const [options, setOptions] = useState({ districts: [], themes: [] });
  const [district, setDistrict] = useState("");
  const [theme, setTheme] = useState("");
  const [courses, setCourses] = useState([]);
  const [activeCourseTab, setActiveCourseTab] = useState("single");
  const [activeMultiCourseId, setActiveMultiCourseId] = useState(null);
  const [activeResults, setActiveResults] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [searching, setSearching] = useState(false);
  const [days, setDays] = useState(() => [createDay()]);
  const [selectedDay, setSelectedDay] = useState(0);
  const [manualStop, setManualStop] = useState({ query: "", visit_minutes: 30 });
  const [planning, setPlanning] = useState(false);
  const [planningError, setPlanningError] = useState("");
  const [itinerary, setItinerary] = useState(null);
  const [themeDays, setThemeDays] = useState(() => [createThemeDay()]);
  const [themeStartDate, setThemeStartDate] = useState(() => localDateString());
  const [themeEndDate, setThemeEndDate] = useState(() => localDateString());
  const [themePage, setThemePage] = useState(0);
  const [selectedThemeDay, setSelectedThemeDay] = useState(0);
  const [themeItinerary, setThemeItinerary] = useState(null);
  const [themePlanningError, setThemePlanningError] = useState("");
  const themePageCount = Math.ceil(themeDays.length / 5);
  const visibleThemeDays = themeDays.slice(themePage * 5, themePage * 5 + 5);

  function shiftDate(value, offset) {
    const date = new Date(`${value}T12:00:00`);
    date.setDate(date.getDate() + offset);
    return localDateString(date);
  }

  useEffect(() => {
    let active = true;
    publicApi
      .get("/visitors/recommended-courses/options")
      .then(({ data }) => {
        if (active) setOptions(data);
      })
      .catch((requestError) => {
        if (active) {
          setError(
            getRequestError(
              requestError,
              t("코스 CSV를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."),
            ),
          );
        }
      })
      .finally(() => {
        if (active) setLoadingOptions(false);
      });
    return () => {
      active = false;
    };
  }, [t]);

  async function handleSubmit(event) {
    event.preventDefault();
    await searchCourses(themeDays[0].date);
  }

  async function searchCourses(travelDate) {
    const searchText = `${district} ${theme} 부산 여행 코스 추천`.trim();
    setSearching(true);
    setActiveResults("courses");
    setCourses([]);
    setItinerary(null);
    setError("");
    setPlanningError("");
    setHasSearched(false);
    try {
      const { data } = await publicApi.post(
        "/visitors/recommended-courses",
        {
          question: searchText,
          travel_date: travelDate,
          district,
          theme,
          limit: 5,
          language: i18n.resolvedLanguage || i18n.language || "ko",
        },
      );
      const foundCourses = data.courses || [];
      const singles = foundCourses.filter((course) => (course.place_items || []).length === 1);
      const multiples = foundCourses.filter((course) => (course.place_items || []).length >= 2);
      setCourses(foundCourses);
      setActiveCourseTab(singles.length ? "single" : "multi");
      setActiveMultiCourseId(multiples[0]?.id ?? null);
      setHasSearched(true);
    } catch (requestError) {
      setCourses([]);
      setError(
        getRequestError(
          requestError,
          t("코스를 검색하지 못했습니다. 잠시 후 다시 시도해 주세요."),
        ),
      );
    } finally {
      setSearching(false);
    }
  }

  function updateDay(dayIndex, key, value) {
    setDays((current) => current.map((day, index) => index === dayIndex ? { ...day, [key]: value } : day));
    setItinerary(null);
  }

  function updateDayLocation(dayIndex, locationKey, field, value) {
    setDays((current) => current.map((day, index) => index === dayIndex
      ? { ...day, [locationKey]: { ...day[locationKey], [field]: value } }
      : day));
    setItinerary(null);
  }

  function addDay() {
    const previous = days.at(-1);
    const nextDate = new Date(`${previous.date}T12:00:00`);
    nextDate.setDate(nextDate.getDate() + 1);
    setDays((current) => [...current, createDay(localDateString(nextDate), previous.end.address)]);
    setSelectedDay(days.length);
    setItinerary(null);
  }

  function addManualStop() {
    const query = manualStop.query.trim();
    if (!query || !manualStop.visit_minutes) return;
    const stop = {
      name: query,
      address: query,
      visit_minutes: Number(manualStop.visit_minutes),
    };
    setDays((current) => current.map((day, index) => index === selectedDay
      ? { ...day, stops: [...day.stops, stop] }
      : day));
    setManualStop({ query: "", visit_minutes: 30 });
    setItinerary(null);
  }

  function addCourseStop(course) {
    const stop = {
      name: course.title,
      address: course.address || "",
      latitude: course.latitude,
      longitude: course.longitude,
      visit_minutes: 30,
      location_source: course.location_source,
    };
    if (!stop.address && (stop.latitude == null || stop.longitude == null)) return;
    if (themeDays[selectedThemeDay]?.stops.length >= 8) return;
    setThemeDays((current) => current.map((day, index) => index === selectedThemeDay
      ? { ...day, stops: [...day.stops, stop] }
      : day));
    setThemeItinerary(null);
    setThemePlanningError("");
  }

  function updateThemeStop(dayIndex, stopIndex, field, value) {
    setThemeDays((current) => current.map((day, index) => index !== dayIndex ? day : {
      ...day,
      stops: day.stops.map((stop, itemIndex) => itemIndex === stopIndex
        ? { ...stop, [field]: field === "visit_minutes" ? Number(value) : value }
        : stop),
    }));
    setThemeItinerary(null);
  }

  function updateThemeDateRange(startDate, endDate) {
    const start = new Date(`${startDate}T12:00:00`);
    const end = new Date(`${endDate}T12:00:00`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return;
    if (end < start) end.setTime(start.getTime());
    const dates = [];
    for (const cursor = new Date(start); cursor <= end && dates.length < 30; cursor.setDate(cursor.getDate() + 1)) {
      dates.push(localDateString(cursor));
    }
    const previousDays = themeDays;
    const nextDays = dates.map((date, index) => {
      const existing = previousDays.find((day) => day.date === date) || previousDays[index];
      return { ...createThemeDay(date), ...(existing || {}), date };
    });
    setThemeStartDate(dates[0]);
    setThemeEndDate(dates.at(-1));
    setThemeDays(nextDays);
    setSelectedThemeDay((current) => Math.min(current, nextDays.length - 1));
    setThemePage(0);
    setThemeItinerary(null);
    if (hasSearched && !searching) void searchCourses(dates[0]);
  }

  function calculateThemeItinerary() {
    setThemePlanningError("");
    const plans = [];
    for (const [dayIndex, day] of themeDays.entries()) {
      if (!day.stops.length) {
        setThemePlanningError(t("테마 코스에 경유지를 추가해 주세요."));
        setThemeItinerary(null);
        return;
      }
      const [startHour, startMinute] = day.start_time.split(":").map(Number);
      const [endHour, endMinute] = day.arrival_by.split(":").map(Number);
      let minutes = startHour * 60 + startMinute;
      const deadline = endHour * 60 + endMinute;
      const schedule = [];
      let previousStop = null;
      for (const stop of day.stops) {
        const travelMinutes = previousStop ? estimateThemeTravelMinutes(previousStop, stop) : 0;
        if (travelMinutes != null) minutes += travelMinutes;
        schedule.push({ name: stop.name, arrival: `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`, visit_minutes: stop.visit_minutes, travel_minutes: travelMinutes });
        minutes += stop.visit_minutes;
        previousStop = stop;
      }
      if (minutes > deadline) {
        setThemePlanningError(t("체류 시간을 줄이거나 도착 희망 시각을 늦춰 주세요."));
        setThemeItinerary(null);
        return;
      }
      plans.push({ date: day.date, day: dayIndex + 1, season: seasonForDate(day.date), schedule, finish_time: `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`, free_minutes: deadline - minutes });
    }
    setThemeItinerary(plans);
  }

  function addSuggestedStop(dayIndex, suggestion) {
    if (!suggestion.address && (suggestion.latitude == null || suggestion.longitude == null)) return;
    if (days[dayIndex]?.stops.length >= 8) return;
    setDays((current) => current.map((day, index) => index === dayIndex
      ? { ...day, stops: [...day.stops, { ...suggestion, visit_minutes: suggestion.visit_minutes || 30 }] }
      : day));
    setSelectedDay(dayIndex);
    setItinerary(null);
  }

  function updateStop(dayIndex, stopIndex, field, value) {
    setDays((current) => current.map((day, index) => index !== dayIndex ? day : {
      ...day,
      stops: day.stops.map((stop, itemIndex) => itemIndex === stopIndex
        ? { ...stop, [field]: field === "visit_minutes" ? Number(value) : value }
        : stop),
    }));
    setItinerary(null);
  }

  function removeStop(dayIndex, stopIndex) {
    setDays((current) => current.map((day, index) => index === dayIndex
      ? { ...day, stops: day.stops.filter((_, itemIndex) => itemIndex !== stopIndex) }
      : day));
    setItinerary(null);
  }

  async function handlePlan() {
    setActiveResults("itinerary");
    setCourses([]);
    setHasSearched(false);
    setItinerary(null);
    setPlanningError("");
    setError("");
    if (days.some((day) => !day.start.address.trim() || !day.end.address.trim())) {
      setPlanningError(t("각 날짜의 출발지와 도착지 주소를 입력해 주세요."));
      return;
    }
    if (days.some((day) => day.stops.some((stop) => !stop.visit_minutes || stop.visit_minutes < 1))) {
      setPlanningError(t("경유지를 추가했다면 각 장소의 체류 시간을 입력해 주세요."));
      return;
    }
    setPlanning(true);
    try {
      const { data } = await publicApi.post("/visitors/recommended-courses/plan", {
        days,
        walk_bands: WALK_BANDS,
      });
      setItinerary(data);
    } catch (requestError) {
      setPlanningError(getRequestError(requestError, t("대중교통 일정을 계산하지 못했습니다.")));
    } finally {
      setPlanning(false);
    }
  }

  const singlePlaceCourses = courses.filter((course) => (course.place_items || []).length === 1);
  const multiPlaceCourses = courses.filter((course) => (course.place_items || []).length >= 2);
  function renderCourseCards(items, singlePlace = false) {
    return <div className="course-results__list">{items.map((course) => {
      const imageCount = (course.place_items || []).filter((place) => place.image).length;
      const titleLength = [...(course.title || "")].length;
      return <article className={`course-card${singlePlace ? " course-card--single-place" : " course-card--multi-selected"}`} key={course.id} style={{ "--course-image-count": Math.max(imageCount, 1), "--course-title-width": `${Math.max(220, Math.min(520, titleLength * 15 + 150))}px` }}>
        <div className="course-card__body">
          <div className="course-card__tags"><span>{course.district}</span><span>{course.theme}</span></div>
          <h3>{course.title}</h3>
          <ol className="course-card__stops" aria-label={t("일정 순서별 장소")}>{(course.place_items || []).map((place, index) => <CoursePlaceCard key={`${course.id}-${index}-${place.name}`} courseId={course.id} place={place} index={index} t={t} />)}</ol>
          <div className="course-card__route-action"><button type="button" onClick={() => addCourseStop(course)} disabled={themeDays[selectedThemeDay].stops.length >= 8 || (!course.address && (course.latitude == null || course.longitude == null))}>{t("{{count}}일차 경유지로 추가", { count: selectedThemeDay + 1 })}</button></div>
        </div>
      </article>;
    })}</div>;
  }
  return (
    <article className="recommended-courses-page">
      <header className="recommended-courses-page__intro">
        <p className="recommended-courses-page__eyebrow">{isTransitTab ? "BUSAN TRANSIT PLANNER" : "BUSAN THEMED TRIPS"}</p>
        <h1>{t(isTransitTab ? "대중교통으로 일정 짜기" : "부산 테마 코스 찾기")}</h1>
        <p>{t(isTransitTab ? "지하철 운행 시각을 사용하고, 역과 장소 사이 도보 시간은 거리별 추정값을 적용합니다." : "구군과 여행 테마를 고르고 원하는 여행 방식을 적어 보세요.")}</p>
      </header>

      <div className="recommended-courses-workspace">
        <nav className="recommended-courses-tabs" aria-label={t("관광 일정 기능")}>
          <Link to={PATHS.VISITORS_THEME_COURSES} aria-current={!isTransitTab ? "page" : undefined}>{t("부산 테마 코스 찾기")}</Link>
          <Link to={PATHS.VISITORS_TRANSIT_PLANNER} aria-current={isTransitTab ? "page" : undefined}>{t("대중교통으로 일정 짜기")}</Link>
        </nav>

        <div className="recommended-courses-workspace__content">

      {!isTransitTab && (
        <section className="theme-itinerary-builder" aria-labelledby="theme-itinerary-title">
          <div className="itinerary-builder__heading">
            <div><p className="recommended-courses-page__eyebrow">{t("BUSAN THEMED TRIPS")}</p><h2 id="theme-itinerary-title">{t("테마 코스 일정")}</h2><p>{t("이동 시간 포함 · 장소 좌표 기반 도보 추정")}</p></div>
            <div className="theme-date-range">
              <label><span>{t("출발일자")}</span><input type="date" value={themeStartDate} max={themeEndDate} onChange={(event) => updateThemeDateRange(event.target.value, themeEndDate)} /></label>
              <label><span>{t("도착일자")}</span><input type="date" value={themeEndDate} min={themeStartDate} max={shiftDate(themeStartDate, 29)} onChange={(event) => updateThemeDateRange(themeStartDate, event.target.value)} /></label>
            </div>
          </div>
          {visibleThemeDays.map((day, visibleIndex) => { const dayIndex = themePage * 5 + visibleIndex; return <section className="itinerary-day" key={day.date}>
            <div className="itinerary-day__heading"><h3>{t("{{count}}일차", { count: dayIndex + 1 })} · {day.date}</h3></div>
            <div className="theme-itinerary-day__fields">
              <label><span>{t("출발 시각")}</span><input type="time" value={day.start_time} onChange={(event) => { setThemeDays((current) => current.map((item, index) => index === dayIndex ? { ...item, start_time: event.target.value } : item)); setThemeItinerary(null); }} /></label>
              <label><span>{t("도착 희망 시각")}</span><input type="time" value={day.arrival_by} onChange={(event) => { setThemeDays((current) => current.map((item, index) => index === dayIndex ? { ...item, arrival_by: event.target.value } : item)); setThemeItinerary(null); }} /></label>
            </div>
            {day.stops.length > 0 && <ol className="itinerary-stop-list">{day.stops.map((stop, stopIndex) => <li key={`${stop.name}-${stopIndex}`}><strong>{stop.name}</strong><span>{stop.address || t("주소를 확인합니다")}</span><label><span>{t("체류 분")}</span><input type="number" min="5" max="1440" step="5" value={stop.visit_minutes} onChange={(event) => updateThemeStop(dayIndex, stopIndex, "visit_minutes", event.target.value)} /></label><button type="button" className="itinerary-link-button" onClick={() => { setThemeDays((current) => current.map((item, index) => index === dayIndex ? { ...item, stops: item.stops.filter((_, itemIndex) => itemIndex !== stopIndex) } : item)); setThemeItinerary(null); }}>{t("삭제")}</button></li>)}</ol>}
          </section>; })}
          {themePageCount > 1 && <nav className="theme-itinerary-pagination" aria-label={t("일정 페이지") }><button type="button" onClick={() => { const nextPage = Math.max(0, themePage - 1); setThemePage(nextPage); setSelectedThemeDay(nextPage * 5); }} disabled={themePage === 0}>{t("이전")}</button><span>{themePage + 1} / {themePageCount}</span><button type="button" onClick={() => { const nextPage = Math.min(themePageCount - 1, themePage + 1); setThemePage(nextPage); setSelectedThemeDay(nextPage * 5); }} disabled={themePage >= themePageCount - 1}>{t("다음")}</button></nav>}
        <form className="course-search" onSubmit={handleSubmit} hidden={isTransitTab}>
        <div className="course-search__filters">
          <label className="course-results__day-select"><span>{t("경유지를 넣을 날짜")}</span><select value={selectedThemeDay} onChange={(event) => setSelectedThemeDay(Number(event.target.value))}>{visibleThemeDays.map((_, index) => { const dayIndex = themePage * 5 + index; return <option key={dayIndex} value={dayIndex}>{t("{{count}}일차", { count: dayIndex + 1 })}</option>; })}</select></label>
          <label>
            <span>{t("구군")}</span>
            <select
              value={district}
              onChange={(event) => setDistrict(event.target.value)}
              disabled={loadingOptions || searching}
            >
              <option value="">{t("전체 구군")}</option>
              {options.districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t("여행 테마")}</span>
            <select
              value={theme}
              onChange={(event) => setTheme(event.target.value)}
              disabled={loadingOptions || searching}
            >
              <option value="">{t("전체 테마")}</option>
              {options.themes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        {loadingOptions && (
          <p className="course-search__hint" role="status">
            {t("코스 정보를 불러오는 중…")}
          </p>
        )}
        {searching && (
          <p className="course-search__hint" role="status">
            {t("코스 찾는 중…")} {t("첫 검색은 로컬 검색 인덱스를 준비하느라 조금 더 걸릴 수 있습니다.")}
          </p>
        )}
        {error && (
          <p className="course-search__error" role="alert">
            {error}
          </p>
        )}

        <button
          className="course-search__submit"
          type="submit"
          disabled={loadingOptions || searching}
        >
          {searching ? t("코스 찾는 중…") : t("코스 찾기")}
        </button>
        </form>

        {!isTransitTab && activeResults === "courses" && courses.length > 0 && (
          <section className="course-results" aria-live="polite">
            <div className="course-results__heading">
              <div><p className="recommended-courses-page__eyebrow">{t("코스 정보 출처: 부산 테마 여행 CSV")}</p><h2>{t("추천 코스")}</h2></div>
              <span className="course-results__count">{courses.length}</span>
            </div>
            <div className="course-result-tabs" role="tablist" aria-label={t("코스 유형")}>
              {singlePlaceCourses.length > 0 && <button type="button" role="tab" aria-selected={activeCourseTab === "single"} className={activeCourseTab === "single" ? "is-active is-single-active" : ""} onClick={() => setActiveCourseTab("single")}>{t("단일 코스")} <span>{singlePlaceCourses.length}</span></button>}
              {multiPlaceCourses.length > 0 && <button type="button" role="tab" aria-selected={activeCourseTab === "multi"} className={activeCourseTab === "multi" ? "is-active is-multi-active" : ""} onClick={() => { setActiveCourseTab("multi"); setActiveMultiCourseId(multiPlaceCourses[0]?.id ?? null); }}>{t("복합 코스")} <span>{multiPlaceCourses.length}</span></button>}
            </div>
            {activeCourseTab === "single" && singlePlaceCourses.length > 0 && <div className="course-type-panel course-type-panel--single" role="tabpanel">{renderCourseCards(singlePlaceCourses, true)}</div>}
            {activeCourseTab === "multi" && multiPlaceCourses.length > 0 && <section className="course-type-panel course-type-panel--multi" role="tabpanel">
              <div className="course-multi-course-tabs" role="tablist" aria-label={t("복합 코스 목록")}>
                {multiPlaceCourses.map((course) => <button key={course.id} type="button" role="tab" aria-selected={activeMultiCourseId === course.id} className={activeMultiCourseId === course.id ? "is-active" : ""} onClick={() => setActiveMultiCourseId(course.id)}><strong>{course.title}</strong><small>{course.district} · {course.theme} · {t("관광지 {{count}}곳", { count: course.place_items.length })}</small></button>)}
              </div>
              {multiPlaceCourses.filter((course) => course.id === activeMultiCourseId).map((course) => <div className="course-multi-selected-panel" role="tabpanel" key={course.id}>{renderCourseCards([course])}</div>)}
            </section>}
            <p className="course-season-note">{t("입력한 여행 날짜의 계절에 어울리는 코스를 먼저 추천합니다.")}</p>
          </section>
        )}

        <button className="course-search__submit itinerary-builder__submit" type="button" onClick={calculateThemeItinerary} disabled={!themeDays.some((day) => day.stops.length > 0)}>{t("테마 일정 계산")}</button>
        {themePlanningError && <p className="course-search__error" role="alert">{themePlanningError}</p>}
        {themeItinerary && <section className="itinerary-results" aria-live="polite"><div className="itinerary-results__heading"><div><p className="recommended-courses-page__eyebrow">{t("BUSAN THEMED TRIPS")}</p><h2>{t("계산한 테마 일정")}</h2></div></div>{themeItinerary.map((day) => <article className="itinerary-result-day" key={day.date}><div className="itinerary-result-day__heading"><h3>{day.date} · {t("{{count}}일차", { count: day.day })}</h3><strong>{t("예상 종료 {{time}}", { time: day.finish_time })}</strong></div><ol className="theme-itinerary-schedule">{day.schedule.map((stop, index) => <li key={`${stop.name}-${index}`}><time>{stop.arrival}</time><strong>{stop.name}</strong><span>{stop.travel_minutes === null ? t("이동 시간 확인 필요") : stop.travel_minutes > 0 ? t("이동 {{count}}분", { count: stop.travel_minutes }) : ""} · {t("체류 {{count}}분", { count: stop.visit_minutes })}</span></li>)}</ol><p>{t("이동 시간은 좌표 기반 도보 추정이며, 첫 장소까지의 이동은 포함하지 않습니다.")}</p></article>)}</section>}
        </section>
      )}

      <section className="itinerary-builder" aria-labelledby="itinerary-builder-title" hidden={!isTransitTab}>
        <div className="itinerary-builder__heading">
          <div>
            <p className="recommended-courses-page__eyebrow">{t("BUSAN TRANSIT PLANNER")}</p>
            <h2 id="itinerary-builder-title">{t("대중교통으로 일정 짜기")}</h2>
            <p>{t("지하철 운행 시각을 사용하고, 역과 장소 사이 도보 시간은 거리별 추정값을 적용합니다.")}</p>
          </div>
          <button className="itinerary-builder__add-day" type="button" onClick={addDay} disabled={planning || days.length >= 7}>
            {t("날짜 추가")}
          </button>
        </div>

        <div className="itinerary-days">
          {days.map((day, dayIndex) => (
            <section className="itinerary-day" key={dayIndex} aria-labelledby={`itinerary-day-${dayIndex}`}>
              <div className="itinerary-day__heading">
                <h3 id={`itinerary-day-${dayIndex}`}>{t("{{count}}일차", { count: dayIndex + 1 })}</h3>
                {days.length > 1 && (
                  <button type="button" className="itinerary-link-button" onClick={() => {
                    setDays((current) => current.filter((_, index) => index !== dayIndex));
                    setSelectedDay((current) => Math.max(0, Math.min(current, days.length - 2)));
                    setItinerary(null);
                  }}>{t("날짜 삭제")}</button>
                )}
              </div>
              <div className="itinerary-day__fields">
                <label>
                  <span>{t("여행 날짜")}</span>
                  <input type="date" value={day.date} onChange={(event) => {
                    const date = event.target.value;
                    setDays((current) => current.map((item, index) => index === dayIndex
                      ? { ...item, date, service_day: serviceDayFor(date) }
                      : item));
                    setItinerary(null);
                  }} disabled={planning} />
                </label>
                <label>
                  <span>{t("운행 요일 시간표")}</span>
                  <select value={day.service_day} onChange={(event) => updateDay(dayIndex, "service_day", event.target.value)} disabled={planning}>
                    {SERVICE_DAYS.map((item) => <option key={item} value={item}>{t(item)}</option>)}
                  </select>
                </label>
                <label>
                  <span>{t("출발 시각")}</span>
                  <input type="time" value={day.start_time} onChange={(event) => updateDay(dayIndex, "start_time", event.target.value)} disabled={planning} />
                </label>
                <label>
                  <span>{t("도착 희망 시각")}</span>
                  <input type="time" value={day.arrival_by} onChange={(event) => updateDay(dayIndex, "arrival_by", event.target.value)} disabled={planning} />
                </label>
                <label className="itinerary-day__address">
                  <span>{t("출발 위치 주소")}</span>
                  <input type="text" value={day.start.address} onChange={(event) => updateDayLocation(dayIndex, "start", "address", event.target.value)} placeholder={t("예: 부산역 또는 도로명 주소")} maxLength={300} disabled={planning} />
                </label>
                <label className="itinerary-day__address">
                  <span>{t("도착 위치 주소")}</span>
                  <input type="text" value={day.end.address} onChange={(event) => updateDayLocation(dayIndex, "end", "address", event.target.value)} placeholder={t("예: 해운대해수욕장 또는 도로명 주소")} maxLength={300} disabled={planning} />
                </label>
              </div>
              {day.stops.length > 0 && (
                <ol className="itinerary-stop-list" aria-label={t("경유지 목록")}>
                  {day.stops.map((stop, stopIndex) => (
                    <li key={`${stop.name}-${stopIndex}`}>
                      <strong>{stop.name}</strong>
                      <span>{stop.address || t("주소를 확인합니다")}</span>
                      <label><span>{t("체류 분")}</span><input type="number" min="5" max="1440" step="5" value={stop.visit_minutes || 30} onChange={(event) => updateStop(dayIndex, stopIndex, "visit_minutes", event.target.value)} disabled={planning} /></label>
                      <button type="button" className="itinerary-link-button" onClick={() => removeStop(dayIndex, stopIndex)} disabled={planning}>{t("삭제")}</button>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>

        <div className="itinerary-stop-adder">
          <h3>{t("장소 이름 또는 주소로 경유지 추가")}</h3>
          <label className="itinerary-stop-adder__location"><span>{t("장소 이름 또는 주소")}</span><input value={manualStop.query} onChange={(event) => setManualStop((value) => ({ ...value, query: event.target.value }))} placeholder={t("예: 감천문화마을 또는 부산 사하구 감내2로 203")} maxLength={300} /></label>
          <label><span>{t("체류 분")}</span><input type="number" min="5" max="1440" step="5" value={manualStop.visit_minutes} onChange={(event) => setManualStop((value) => ({ ...value, visit_minutes: event.target.value === "" ? "" : Number(event.target.value) }))} /></label>
          <button type="button" onClick={addManualStop} disabled={planning || days[selectedDay].stops.length >= 8 || !manualStop.query.trim() || !manualStop.visit_minutes}>{t("{{count}}일차에 추가", { count: selectedDay + 1 })}</button>
          {days.length > 1 && <label className="itinerary-stop-adder__day"><span>{t("추가할 날짜")}</span><select value={selectedDay} onChange={(event) => setSelectedDay(Number(event.target.value))}>{days.map((_, index) => <option value={index} key={index}>{t("{{count}}일차", { count: index + 1 })}</option>)}</select></label>}
        </div>

        <button className="course-search__submit itinerary-builder__submit" type="button" onClick={handlePlan} disabled={planning}>
          {planning ? t("일정 계산 중…") : t("대중교통 일정 계산")}
        </button>
        {planningError && <p className="course-search__error" role="alert">{planningError}</p>}
      </section>

      {isTransitTab && activeResults === "itinerary" && itinerary && (
        <section className="itinerary-results" aria-live="polite">
          <div className="itinerary-results__heading">
            <div>
              <p className="recommended-courses-page__eyebrow">{t("SUBWAY SCHEDULE OVERVIEW")}</p>
              <h2>{t("대중교통 일정")}</h2>
            </div>
            <span>{itinerary.attribution}</span>
          </div>
          {itinerary.days.map((day) => (
            <article className="itinerary-result-day" key={`${day.date}-${day.day}`}>
              <div className="itinerary-result-day__heading">
                <h3>{day.date} · {t("{{count}}일차", { count: day.day })}</h3>
                <strong className={day.on_time ? "is-on-time" : "is-late"}>
                  {day.on_time ? t("희망 시각 안에 도착할 것으로 추정") : t("희망 시각보다 늦게 도착할 것으로 추정")}
                  {" · "}{t("예상 도착 {{time}}", { time: day.arrival_time })}
                </strong>
              </div>
              <ol className="itinerary-result-segments">
                {day.segments.map((segment, segmentIndex) => (
                  <li key={`${segment.from}-${segment.to}-${segmentIndex}`}>
                    <div className="itinerary-result-segment__heading"><strong>{segment.from} → {segment.to}</strong><span>{t("예상 도착 {{time}}", { time: segment.arrival_time })}</span></div>
                    <div className="itinerary-station-summary">
                      <p>{t("출발지 인근역")}: <strong>{segment.start_station}역</strong> · {segment.start_station_distance_m}m · {t("열차 {{time}} 출발", { time: segment.departure_time })} · {t("역까지 약 {{count}}분 (추정)", { count: segment.start_walk_estimate_minutes })}</p>
                      <p>{t("도착지 인근역")}: <strong>{segment.end_station}역</strong> · {segment.end_station_distance_m}m · {t("열차 {{time}} 도착", { time: segment.train_arrival_time })} · {t("목적지까지 약 {{count}}분 (추정)", { count: segment.end_walk_estimate_minutes })}</p>
                    </div>
                    {segment.transfers?.length > 0 && (
                      <ul className="itinerary-transfer-list" aria-label={t("환승 구간")}>
                        {segment.transfers.map((transfer, transferIndex) => (
                          <li key={`${transfer.from_name}-${transfer.to_name}-${transferIndex}`}>
                            <strong>{t("{{line}}호선에서 {{nextLine}}호선으로 환승", { line: transfer.from_line.replace("L", ""), nextLine: transfer.to_line.replace("L", "") })}</strong>
                            <span>{transfer.from_name}역 → {transfer.to_name}역 · {transfer.arrival_time}{transfer.departure_time ? ` → ${transfer.departure_time}` : ""} · {t("환승 이동 약 {{count}}분", { count: transfer.minutes })}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
              {day.on_time && day.free_minutes > 0 && day.recommendations?.length > 0 && (
                <section className="itinerary-stop-recommendations" aria-label={t("남는 시간 경유지 추천")}>
                  <div>
                    <h4>{t("경유지를 추가해 볼까요?")}</h4>
                    <p>{day.recommendation_source === "theme_course"
                      ? t("도착 희망 시각까지 약 {{count}}분 여유가 있습니다. 이동 시간 기준으로 가능한 테마 코스 후보입니다. 체류 시간과 운영 정보를 확인해 주세요.", { count: day.free_minutes })
                      : t("도착 희망 시각까지 약 {{count}}분 여유가 있습니다. 가능한 테마 코스 후보가 없어 관광지 목록에서 이동 시간이 맞는 장소를 골랐습니다. 체류 시간은 별도로 확인해 주세요.", { count: day.free_minutes })}</p>
                  </div>
                  <ul>
                    {day.recommendations.map((suggestion) => (
                      <li key={`${suggestion.id}-${suggestion.name}`}>
                        <div><strong>{suggestion.name}</strong><span>{suggestion.theme}{suggestion.description ? ` · ${suggestion.description}` : ""}</span></div>
                        <button type="button" onClick={() => addSuggestedStop(day.day - 1, suggestion)} disabled={planning || days[day.day - 1]?.stops.length >= 8}>{t("경유지로 추가")}</button>
                      </li>
                    ))}
                  </ul>
                  <small>{day.recommendation_source === "theme_course" ? t("추천 출처: 테마 코스") : t("추천 출처: 관광지 목록")}</small>
                </section>
              )}
              {day.resolved_locations.some((location) => location.resolved_address) && (
                <details className="itinerary-resolved-addresses">
                  <summary>{t("주소 검색 결과 확인")}</summary>
                  <ul>{day.resolved_locations.map((location, index) => location.resolved_address
                    ? <li key={`${location.label}-${index}`}>{location.label}: {location.resolved_address}</li>
                    : null)}</ul>
                </details>
              )}
            </article>
          ))}
          <p className="itinerary-results__note">{t("출발지와 역, 역과 목적지 사이의 이동 시간은 거리 구간별 설정값을 적용한 추정치로 일정과 도착 시각에 포함합니다. 실제 도보 경로와 현장 상황에 따라 달라질 수 있어 계산 결과는 참고용입니다. 버스 경로와 실시간 운행 정보는 포함하지 않습니다.")}</p>
        </section>
      )}

      {!isTransitTab && activeResults === "courses" && !searching && !error && hasSearched && courses.length === 0 && (
        <p className="course-results__empty">
          {t("검색 조건에 맞는 코스를 찾지 못했습니다. 구군이나 테마를 넓혀 다시 검색해 보세요.")}
        </p>
      )}
        </div>
      </div>
    </article>
  );
}

export default VisitorsRecommendedCourses;
