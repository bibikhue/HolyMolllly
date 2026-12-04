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
  const [question, setQuestion] = useState("");
  const [courses, setCourses] = useState([]);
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
    const searchText =
      question.trim() || `${district} ${theme} 부산 여행 코스 추천`;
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
          district,
          theme,
          limit: 5,
          language: i18n.resolvedLanguage || i18n.language || "ko",
        },
      );
      setCourses(data.courses || []);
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
    addSuggestedStop(selectedDay, {
      name: course.title,
      address: course.address || "",
      latitude: course.latitude,
      longitude: course.longitude,
      visit_minutes: 0,
      location_source: course.location_source,
    });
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

      <form className="course-search" onSubmit={handleSubmit} hidden={isTransitTab}>
        <div className="course-search__filters">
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

        <label className="course-search__question">
          <span>{t("원하는 여행을 적어 주세요")}</span>
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={t(
              "예: 해운대구에서 바다 풍경을 보며 걷는 도보여행 코스",
            )}
            rows={3}
            maxLength={1000}
            disabled={searching}
          />
        </label>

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

      {!isTransitTab && activeResults === "courses" && courses.length > 0 && (
        <section className="course-results" aria-live="polite">
          <div className="course-results__heading">
            <div>
              <p className="recommended-courses-page__eyebrow">
                {t("코스 정보 출처: 부산 테마 여행 CSV")}
              </p>
              <h2>{t("추천 코스")}</h2>
            </div>
            <label className="course-results__day-select"><span>{t("경유지를 넣을 날짜")}</span><select value={selectedDay} onChange={(event) => setSelectedDay(Number(event.target.value))}>{days.map((_, index) => <option key={index} value={index}>{t("{{count}}일차", { count: index + 1 })}</option>)}</select></label>
            <span className="course-results__count">{courses.length}</span>
          </div>

          <div className="course-results__list">
            {courses.map((course) => (
              <article className="course-card" key={course.id}>
                <div className="course-card__body">
                  <div className="course-card__tags">
                    <span>{course.district}</span>
                    <span>{course.theme}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <ol className="course-card__stops" aria-label={t("일정 순서별 장소")}
                    >{(course.place_items || []).map((place, index) => (
                      <CoursePlaceCard
                        key={`${course.id}-${index}-${place.name}`}
                        courseId={course.id}
                        place={place}
                        index={index}
                        t={t}
                      />
                    ))}</ol>
                  <div className="course-card__route-action">
                    <span>{t(course.location_source === "theme_course" ? "위치: 테마 코스 자료" : course.location_source === "tourism_list" ? "위치: 관광지 목록 보완" : "주소 확인 필요")}</span>
                    <button type="button" onClick={() => addCourseStop(course)} disabled={planning || days[selectedDay].stops.length >= 8 || (!course.address && (course.latitude == null || course.longitude == null))}>
                      {t("{{count}}일차 경유지로 추가", { count: selectedDay + 1 })}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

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
