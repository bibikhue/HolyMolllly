import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { publicApi } from "../../apis/request.js";
import { PATHS } from "../../constants/paths";
import { clearThemeDraft, readThemeDraft, readThemeSearchCache, saveThemeDraft, saveThemeSearchCache } from "./themeItineraryStorage.js";
import ItineraryPlaceDetails from "./ItineraryPlaceDetails.jsx";
import { fillMissingPlaceDetails } from "./themePlaceDetails.js";
import ConfirmAutomaticPlan from "./ConfirmAutomaticPlan.jsx";
import { chooseAutomaticStops, courseThemeStops } from "./automaticThemeStops.js";
import { buildThemeDaySchedule } from "./themeSchedule.js";
import TimeField from "./TimeField.jsx";
import MultiCourseBrowser from "./MultiCourseBrowser.jsx";
import { coursePlaceImage } from "./coursePlaceImage.js";
import CourseCarousel from "./CourseCarousel.jsx";
import TripDateCalendar from "./TripDateCalendar.jsx";
import TransitJourney from "./TransitJourney.jsx";
import TransitStopList from "./TransitStopList.jsx";
import "./RecommendedCourses.css";

function getRequestError(error, fallback) {
  return error.response?.data?.detail || error.response?.data?.message || fallback;
}

// Set to false to restore the previous horizontal course list.
const USE_CENTERED_COURSE_CAROUSEL = true;
// Set to false to restore the nested multi-course tabs.
const USE_COMPACT_MULTI_COURSES = true;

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

function CoursePlaceCard({ courseId, place, index, t, courseImage, singlePlace }) {
  const [isOpen, setIsOpen] = useState(false);
  const [failedImages, setFailedImages] = useState([]);
  const imageUrl = coursePlaceImage(place, courseImage, singlePlace, failedImages);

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
        {imageUrl ? (
          <img src={imageUrl} alt={place.name} loading="lazy" onError={() => setFailedImages((current) => [...current, imageUrl])} />
        ) : <span className="course-place-card__image-empty"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="4" y="5" width="24" height="22" rx="3" /><circle cx="11" cy="12" r="2" /><path d="m5 24 8-8 5 5 4-4 6 6" /></svg><span>{t("이미지 없음")}</span></span>}
      </button>
      <strong className="course-place-card__name">{place.name}</strong>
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
  const [restoredThemeDraft] = useState(() => readThemeDraft());
  const [restoredSearchCache] = useState(() => readThemeSearchCache());
  const initialThemeSearches = { ...restoredThemeDraft?.dayFilters, ...restoredThemeDraft?.daySearches, ...restoredSearchCache };
  const [searchCacheSaveFailed, setSearchCacheSaveFailed] = useState(false);
  const [themeSaveStatus, setThemeSaveStatus] = useState(() => restoredThemeDraft ? "saved" : "");
  const [themeResetVersion, setThemeResetVersion] = useState(0);
  const restoredSearch = initialThemeSearches[restoredThemeDraft ? restoredThemeDraft.days[restoredThemeDraft.selectedDay].date : localDateString()];
  const [options, setOptions] = useState({ districts: [], themes: [] });
  const [district, setDistrict] = useState(() => restoredSearch?.district ?? restoredThemeDraft?.district ?? "");
  const [theme, setTheme] = useState(() => restoredSearch?.theme ?? restoredThemeDraft?.theme ?? "");
  const [courses, setCourses] = useState(() => restoredSearch?.courses || []);
  const [includeAddedCourses, setIncludeAddedCourses] = useState(() => restoredThemeDraft?.includeAddedCourses || false);
  const [activeCourseTab, setActiveCourseTab] = useState(() => restoredSearch?.activeCourseTab || "single");
  const [activeMultiCourseId, setActiveMultiCourseId] = useState(() => restoredSearch?.activeMultiCourseId ?? null);
  const [activeResults, setActiveResults] = useState(() => restoredSearch?.hasSearched ? "courses" : null);
  const [hasSearched, setHasSearched] = useState(() => restoredSearch?.hasSearched || false);
  const [error, setError] = useState("");
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [searching, setSearching] = useState(false);
  const [days, setDays] = useState(() => [createDay()]);
  const nextTransitStopId = useRef(0);
  const [selectedDay, setSelectedDay] = useState(0);
  const [manualStop, setManualStop] = useState({ query: "", visit_minutes: 30 });
  const [planning, setPlanning] = useState(false);
  const [planningError, setPlanningError] = useState("");
  const [itinerary, setItinerary] = useState(null);
  const [themeDays, setThemeDays] = useState(() => restoredThemeDraft?.days || [createThemeDay()]);
  const [themeStartDate, setThemeStartDate] = useState(() => restoredThemeDraft?.days[0].date || localDateString());
  const [themeEndDate, setThemeEndDate] = useState(() => restoredThemeDraft?.days.at(-1).date || localDateString());
  const [themePage, setThemePage] = useState(() => Math.floor((restoredThemeDraft?.selectedDay || 0) / 5));
  const [themeStep, setThemeStep] = useState(() => restoredThemeDraft ? 3 : 0);
  const [furthestThemeStep, setFurthestThemeStep] = useState(() => restoredThemeDraft ? 3 : 0);
  const [dateSelectionPending, setDateSelectionPending] = useState(false);
  const [themeStepError, setThemeStepError] = useState("");
  const themeStepHeading = useRef(null);
  const themeSteps = ["날짜 선택", "여행 시간", "장소·조건 선택", "일정 확인"];
  const [selectedThemeDay, setSelectedThemeDay] = useState(() => restoredThemeDraft?.selectedDay || 0);
  const [isThemeDayOpen, setIsThemeDayOpen] = useState(true);
  const themeDaySearches = useRef(initialThemeSearches);
  const [themeItinerary, setThemeItinerary] = useState(() => restoredThemeDraft?.itinerary || null);
  const [themePlanningError, setThemePlanningError] = useState("");
  const [showAutomaticPlanConfirm, setShowAutomaticPlanConfirm] = useState(false);
  const [automaticPlanning, setAutomaticPlanning] = useState(false);
  const [automaticProgress, setAutomaticProgress] = useState(null);
  const [checkingPlaceDetails, setCheckingPlaceDetails] = useState(false);
  const themePlanBusy = automaticPlanning || checkingPlaceDetails;
  const themePageCount = Math.ceil(themeDays.length / 5);
  const visibleThemeDays = themeDays.slice(themePage * 5, themePage * 5 + 5);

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
    if (themeStep !== 2) return;
    await searchCourses(themeDays[selectedThemeDay].date);
  }

  async function searchCourses(travelDate, filters = { district, theme }) {
    const searchText = `${filters.district} ${filters.theme} 부산 여행 코스 추천`.trim();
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
          district: filters.district,
          theme: filters.theme,
          single_limit: 10,
          multi_limit: 5,
          include_context: false,
          exclude_course_ids: includeAddedCourses ? [] : [...new Set(themeDays.flatMap((day) => day.stops).filter((stop) => stop.source_course_id != null).map((stop) => String(stop.source_course_id)))],
          language: i18n.resolvedLanguage || i18n.language || "ko",
        },
      );
      const foundCourses = data.courses || [];
      const singles = foundCourses.filter((course) => (course.place_items || []).length === 1);
      const multiples = foundCourses.filter((course) => (course.place_items || []).length >= 2);
      themeDaySearches.current[travelDate] = {
        district: filters.district, theme: filters.theme, courses: foundCourses,
        activeResults: "courses", hasSearched: true, error: "",
        activeCourseTab: singles.length ? "single" : "multi", activeMultiCourseId: multiples[0]?.id ?? null,
      };
      persistThemeSearchCache();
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
      client_id: `transit-stop-${nextTransitStopId.current++}`,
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
    if (!includeAddedCourses && isCourseAdded(course)) return;
    const stops = courseThemeStops(course);
    if (!canAddCourse(course)) return;
    setThemeDays((current) => current.map((day, index) => index === selectedThemeDay
      ? { ...day, stops: [...day.stops, ...stops] }
      : day));
    setThemeItinerary(null);
    setThemePlanningError("");
  }

  function persistThemeSearchCache() {
    if (!Object.values(themeDaySearches.current).some((entry) => entry.hasSearched)) return;
    setSearchCacheSaveFailed(!saveThemeSearchCache(themeDaySearches.current));
  }

  function rememberCurrentThemeSearch() {
    const date = themeDays[selectedThemeDay].date;
    if (hasSearched || !themeDaySearches.current[date]?.hasSearched) {
      themeDaySearches.current[date] = { district, theme, courses, activeResults, hasSearched, error, activeCourseTab, activeMultiCourseId };
    }
    persistThemeSearchCache();
  }

  function selectCourseView(tab, multiId = activeMultiCourseId) {
    setActiveCourseTab(tab);
    setActiveMultiCourseId(multiId);
    themeDaySearches.current[themeDays[selectedThemeDay].date] = {
      district, theme, courses, activeResults, hasSearched, error,
      activeCourseTab: tab, activeMultiCourseId: multiId,
    };
    persistThemeSearchCache();
  }

  function selectThemeDay(dayIndex, open = true) {
    rememberCurrentThemeSearch();
    const saved = themeDaySearches.current[themeDays[dayIndex].date];
    if (dayIndex !== selectedThemeDay || (!hasSearched && saved?.hasSearched)) {
      setDistrict(saved?.district || "");
      setTheme(saved?.theme || "");
      setCourses(saved?.courses || []);
      setActiveResults(saved?.activeResults || null);
      setHasSearched(saved?.hasSearched || false);
      setError(saved?.error || "");
      setActiveCourseTab(saved?.activeCourseTab || "single");
      setActiveMultiCourseId(saved?.activeMultiCourseId ?? null);
    }
    setSelectedThemeDay(dayIndex);
    setIsThemeDayOpen(open);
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
    for (const cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 1)) {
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
    setActiveResults(null);
    setHasSearched(false);
    setThemeStepError("");
  }

  function changeThemeStep(nextStep, { preserveSearchCache = false } = {}) {
    const invalidDayIndex = themeDays.findIndex((day) =>
      !day.start_time || !day.arrival_by || day.start_time >= day.arrival_by);
    if (nextStep > themeStep && themeStep === 1 && invalidDayIndex !== -1) {
      setThemePage(Math.floor(invalidDayIndex / 5));
      setThemeStepError(t("종료 시간은 시작 시간보다 늦게 설정해 주세요."));
      return;
    }
    setThemeStepError("");
    if (themeStep === 2 && nextStep !== 2 && !preserveSearchCache) rememberCurrentThemeSearch();
    if (nextStep === 2) {
      const dayIndex = themeStep < 2 ? 0 : selectedThemeDay;
      setThemePage(Math.floor(dayIndex / 5));
      selectThemeDay(dayIndex);
    }
    setThemeStep(nextStep);
    setFurthestThemeStep((current) => Math.max(current, nextStep));
    requestAnimationFrame(() => themeStepHeading.current?.focus());
  }

  function canNavigateThemeStep(index) {
    if (themePlanBusy || searching || index > furthestThemeStep) return false;
    if (index > 0 && dateSelectionPending) return false;
    if (index > 1 && themeDays.some((day) => !day.start_time || !day.arrival_by || day.start_time >= day.arrival_by)) return false;
    return index !== 3 || Boolean(themeItinerary);
  }

  function calculateThemeItinerary(plannedDays = themeDays, { preserveSearchCache = false, selectedDayIndex = selectedThemeDay } = {}) {
    setThemePlanningError("");
    const plans = [];
    for (const [dayIndex, day] of plannedDays.entries()) {
      if (!day.stops.length) {
        setThemePlanningError(t("테마 코스에 경유지를 추가해 주세요."));
        setThemeItinerary(null);
        return false;
      }
      const plan = buildThemeDaySchedule(day, day.stops);
      if (!plan) {
        setThemePlanningError(t("식사 시간과 이동 시간을 제외하면 일정이 부족합니다. 체류 시간을 줄이거나 도착 희망 시각을 늦춰 주세요."));
        setThemeItinerary(null);
        return false;
      }
      plans.push({ date: day.date, day: dayIndex + 1, season: seasonForDate(day.date), ...plan });
    }
    setThemeItinerary(plans);
    if (!preserveSearchCache) rememberCurrentThemeSearch();
    const daySearches = Object.fromEntries(plannedDays.map((day) => [day.date, themeDaySearches.current[day.date] || { district: "", theme: "" }]));
    const dayFilters = Object.fromEntries(plannedDays.map((day) => {
      const filters = daySearches[day.date];
      return [day.date, { district: filters.district || "", theme: filters.theme || "" }];
    }));
    const selectedFilters = dayFilters[plannedDays[selectedDayIndex].date];
    setThemeSaveStatus(saveThemeDraft({ days: plannedDays, itinerary: plans, district: selectedFilters.district, theme: selectedFilters.theme, includeAddedCourses, selectedDay: selectedDayIndex, dayFilters, daySearches }) ? "saved" : "save-failed");
    changeThemeStep(3, { preserveSearchCache });
    return true;
  }

  function resetThemeItinerary() {
    if (!clearThemeDraft()) {
      setThemeSaveStatus("reset-failed");
      return;
    }
    const today = localDateString();
    setThemeDays([createThemeDay(today)]);
    setThemeStartDate(today);
    setThemeEndDate(today);
    setThemePage(0);
    setSelectedThemeDay(0);
    setIsThemeDayOpen(true);
    setDateSelectionPending(false);
    setDistrict("");
    setTheme("");
    setIncludeAddedCourses(false);
    setCourses([]);
    setHasSearched(false);
    setActiveResults(null);
    setActiveCourseTab("single");
    setActiveMultiCourseId(null);
    setError("");
    setThemeStepError("");
    setThemePlanningError("");
    setThemeItinerary(null);
    setShowAutomaticPlanConfirm(false);
    setThemeSaveStatus("");
    setSearchCacheSaveFailed(false);
    setAutomaticProgress(null);
    themeDaySearches.current = {};
    setThemeResetVersion((current) => current + 1);
    setFurthestThemeStep(0);
    changeThemeStep(0);
  }

  async function refreshThemePlaceDetails(plannedDays) {
    const names = [...new Set(plannedDays.flatMap((day) => day.stops.flatMap((stop) => [stop.name, ...(stop.place_details || []).map((place) => place.name)])).filter(Boolean))];
    try {
      const found = [];
      for (let offset = 0; offset < names.length; offset += 500) {
        const { data } = await publicApi.post("/visitors/recommended-courses/details", { place_names: names.slice(offset, offset + 500) });
        if (Array.isArray(data.places)) found.push(...data.places);
      }
      return fillMissingPlaceDetails(plannedDays, found);
    } catch {
      // Optional detail lookup must not prevent calculating an existing itinerary.
      return plannedDays;
    }
  }

  async function handleThemePlan() {
    if (themeDays.some((day) => !day.stops.length)) {
      setShowAutomaticPlanConfirm(true);
      return;
    }
    setCheckingPlaceDetails(true);
    try {
      const enrichedDays = await refreshThemePlaceDetails(themeDays);
      if (calculateThemeItinerary(enrichedDays)) setThemeDays(enrichedDays);
    } finally {
      setCheckingPlaceDetails(false);
    }
  }

  async function recommendMissingThemeDays() {
    rememberCurrentThemeSearch();
    setShowAutomaticPlanConfirm(false);
    setAutomaticPlanning(true);
    setThemePlanningError("");
    try {
      const nextDays = themeDays.map((day) => ({ ...day, stops: [...day.stops] }));
      const total = nextDays.filter((day) => !day.stops.length).length;
      let completed = 0;
      let lastCompletedDay = selectedThemeDay;
      const excluded = new Set(nextDays.flatMap((day) => day.stops).filter((stop) => stop.source_course_id != null).map((stop) => String(stop.source_course_id)));
      const existingNames = new Set(nextDays.flatMap((day) => day.stops).map((stop) => stop.name));
      for (const [dayIndex, day] of nextDays.entries()) {
        if (day.stops.length) continue;
        setAutomaticProgress({ dayIndex, completed, total });
        setThemePage(Math.floor(dayIndex / 5));
        const filters = dayIndex === selectedThemeDay ? { district, theme } : themeDaySearches.current[day.date] || {};
        const { data } = await publicApi.post("/visitors/recommended-courses", {
          question: `${filters.district || ""} ${filters.theme || ""} 부산 여행 코스 추천`.trim(),
          district: filters.district || "",
          theme: filters.theme || "",
          travel_date: day.date,
          single_limit: 10,
          multi_limit: 5,
          include_context: false,
          exclude_course_ids: includeAddedCourses ? [] : [...excluded],
          language: i18n.resolvedLanguage || i18n.language || "ko",
        });
        const found = data.courses || [];
        const recommendedSearch = {
          district: filters.district || "", theme: filters.theme || "", courses: found,
          activeResults: "courses", hasSearched: true, error: "",
          activeCourseTab: found.some((course) => course.place_items?.length === 1) ? "single" : "multi",
          activeMultiCourseId: found.find((course) => course.place_items?.length >= 2)?.id ?? null,
        };
        themeDaySearches.current[day.date] = recommendedSearch;
        const candidates = (data.courses || []).filter((course) => includeAddedCourses || (!excluded.has(String(course.id)) && !existingNames.has(course.title)));
        const stops = chooseAutomaticStops(day, candidates, { previousDays: nextDays });
        if (!stops) throw new Error(t("{{count}}일차에 시간과 조건에 맞는 코스를 찾지 못했습니다. 검색 조건이나 여행 시간을 조정해 주세요.", { count: dayIndex + 1 }));
        recommendedSearch.activeCourseTab = stops[0].source_course_type;
        if (recommendedSearch.activeCourseTab === "multi") recommendedSearch.activeMultiCourseId = stops[0].source_course_id;
        day.stops = stops;
        completed += 1;
        lastCompletedDay = dayIndex;
        // Publish each completed date immediately while the next request runs.
        setThemeDays(nextDays.map((item) => ({ ...item, stops: [...item.stops] })));
        setSelectedThemeDay(dayIndex);
        setIsThemeDayOpen(true);
        setDistrict(recommendedSearch.district);
        setTheme(recommendedSearch.theme);
        setCourses(found);
        setActiveResults("courses");
        setHasSearched(true);
        setError("");
        setActiveCourseTab(recommendedSearch.activeCourseTab);
        setActiveMultiCourseId(recommendedSearch.activeMultiCourseId);
        setAutomaticProgress({ dayIndex, completed, total });
        persistThemeSearchCache();
        for (const stop of stops) {
          if (stop.source_course_id != null) excluded.add(String(stop.source_course_id));
          existingNames.add(stop.name);
        }
      }
      const enrichedDays = await refreshThemePlaceDetails(nextDays);
      if (calculateThemeItinerary(enrichedDays, { preserveSearchCache: true, selectedDayIndex: lastCompletedDay })) setThemeDays(enrichedDays);
    } catch (requestError) {
      setThemePlanningError(getRequestError(requestError, requestError.message || t("코스를 검색하지 못했습니다. 잠시 후 다시 시도해 주세요.")));
    } finally {
      persistThemeSearchCache();
      setAutomaticPlanning(false);
      setAutomaticProgress(null);
    }
  }

  function addSuggestedStop(dayIndex, suggestion) {
    if (!suggestion.address && (suggestion.latitude == null || suggestion.longitude == null)) return;
    if (days[dayIndex]?.stops.length >= 8) return;
    const stop = { ...suggestion, client_id: `transit-stop-${nextTransitStopId.current++}`, visit_minutes: suggestion.visit_minutes || 30 };
    setDays((current) => current.map((day, index) => {
      if (index !== dayIndex) return day;
      const insertion = Number.isInteger(suggestion.insert_at)
        ? Math.max(0, Math.min(suggestion.insert_at, day.stops.length)) : day.stops.length;
      const stops = [...day.stops];
      stops.splice(insertion, 0, stop);
      return { ...day, stops };
    }));
    setSelectedDay(dayIndex);
    setItinerary(null);
  }

  function updateStop(dayIndex, stopIndex, field, value) {
    setDays((current) => current.map((day, index) => index !== dayIndex ? day : {
      ...day,
      stops: day.stops.map((stop, itemIndex) => itemIndex === stopIndex
        ? {
          ...stop,
          [field]: field === "visit_minutes" ? Number(value) : value,
          // Manually entered place names also serve as the lookup query.
          ...(field === "name" && stop.address === stop.name && stop.latitude == null && stop.longitude == null ? { address: value } : {}),
          ...(field === "address" ? { latitude: undefined, longitude: undefined } : {}),
        }
        : stop),
    }));
    setItinerary(null);
    setPlanningError("");
  }

  function reorderStops(dayIndex, stopIndex, targetIndex) {
    setDays((current) => current.map((day, index) => {
      if (index !== dayIndex) return day;
      if (targetIndex < 0 || targetIndex >= day.stops.length) return day;
      const stops = [...day.stops];
      const [moved] = stops.splice(stopIndex, 1);
      stops.splice(targetIndex, 0, moved);
      return { ...day, stops };
    }));
    setItinerary(null);
    setPlanningError("");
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
    if (days.some((day) => day.stops.some((stop) => !stop.name?.trim()))) {
      setPlanningError(t("경유지 이름을 입력해 주세요."));
      return;
    }
    if (days.some((day) => day.stops.some((stop) => !stop.address?.trim() && (stop.latitude == null || stop.longitude == null)))) {
      setPlanningError(t("경유지 주소 또는 장소 이름을 입력해 주세요."));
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

  const addedStops = themeDays.flatMap((day) => day.stops);
  // Keep the complete search response visible after choosing a course.
  // Previously added courses are excluded by the API on the next search.
  const availableCourses = courses;
  const isCourseAdded = (course) => addedStops.some((stop) =>
    stop.source_course_id != null ? String(stop.source_course_id) === String(course.id) : stop.name === course.title);
  function canAddCourse(course) {
    const stops = courseThemeStops(course);
    const current = themeDays[selectedThemeDay].stops;
    return stops.length > 0 && current.length + stops.length <= 8
      && (includeAddedCourses || !isCourseAdded(course))
      && (stops[0].source_course_type !== "multi" || !current.some((stop) => stop.source_course_type === "multi"));
  }
  const singlePlaceCourses = availableCourses.filter((course) => (course.place_items || []).length === 1);
  const multiPlaceCourses = availableCourses.filter((course) => (course.place_items || []).length >= 2);
  const displayedCourseTab = singlePlaceCourses.length === 0 ? "multi" : multiPlaceCourses.length === 0 ? "single" : activeCourseTab;
  function renderCourseCards(items, singlePlace = false) {
    const cards = items.map((course) => {
      const imageCount = (course.place_items || []).filter((place) => place.image).length;
      const titleLength = [...(course.title || "")].length;
      return <article className={`course-card${singlePlace ? " course-card--single-place" : " course-card--multi-selected"}`} key={course.id} style={{ "--course-image-count": Math.max(imageCount, 1), "--course-title-width": `${Math.max(220, Math.min(520, titleLength * 15 + 150))}px` }}>
        <div className="course-card__body">
          <div className="course-card__tags"><span>{course.district}</span><span>{course.theme}</span></div>
          <h3>{course.title}</h3>
          <ol className="course-card__stops" aria-label={t("일정 순서별 장소")}>{(course.place_items || []).map((place, index) => <CoursePlaceCard key={`${course.id}-${index}-${place.name}`} courseId={course.id} place={place} index={index} t={t} courseImage={course.image} singlePlace={course.place_items?.length === 1} />)}</ol>
          <div className="course-card__route-action"><button type="button" onClick={() => addCourseStop(course)} disabled={!canAddCourse(course)}>{t("{{count}}일차 경유지로 추가", { count: selectedThemeDay + 1 })}</button></div>
        </div>
      </article>;
    });
    if (singlePlace && USE_CENTERED_COURSE_CAROUSEL) {
      return <CourseCarousel key={items.map((course) => course.id).join("-")}>{cards}</CourseCarousel>;
    }
    return <div className="course-results__list">{cards}</div>;
  }
  function renderThemeSearchPanel() {
    return <>
        <form className="course-search" onSubmit={handleSubmit}>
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


        {searchCacheSaveFailed && <p className="course-search__error" role="status">{t("추천 목록을 이 브라우저에 저장하지 못했습니다.")}</p>}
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

        <div className="theme-wizard-actions">
        <button
          className="course-search__submit"
          type="submit"
          disabled={loadingOptions || searching}
        >
          {searching ? t("코스 찾는 중…") : t("코스 찾기")}
        </button>
        </div>
        </form>

        {!isTransitTab && activeResults === "courses" && hasSearched && (
          <section className="course-results" aria-live="polite">
            <div className="course-result-tabs" role="tablist" aria-label={t("코스 유형")}>
              <button type="button" role="tab" disabled={singlePlaceCourses.length === 0} aria-selected={displayedCourseTab === "single"} className={displayedCourseTab === "single" ? "is-active is-single-active" : ""} onClick={() => selectCourseView("single")}>{t("단일 코스")} <span>{singlePlaceCourses.length}</span></button>
              <button type="button" role="tab" disabled={multiPlaceCourses.length === 0} aria-selected={displayedCourseTab === "multi"} className={displayedCourseTab === "multi" ? "is-active is-multi-active" : ""} onClick={() => selectCourseView("multi", multiPlaceCourses[0]?.id ?? null)}>{t("복합 코스")} <span>{multiPlaceCourses.length}</span></button>
            </div>
            {displayedCourseTab === "single" && singlePlaceCourses.length > 0 && <div className="course-type-panel course-type-panel--single" role="tabpanel">{renderCourseCards(singlePlaceCourses, true)}</div>}
            {displayedCourseTab === "multi" && multiPlaceCourses.length > 0 && <section className="course-type-panel course-type-panel--multi" role="tabpanel">
              {USE_COMPACT_MULTI_COURSES ? <MultiCourseBrowser
                courses={multiPlaceCourses}
                selectedId={activeMultiCourseId}
                onSelect={(id) => selectCourseView("multi", id)}
                renderPlace={(course, place, index) => <CoursePlaceCard key={`${course.id}-${index}`} courseId={course.id} place={place} index={index} t={t} courseImage={course.image} singlePlace={course.place_items?.length === 1} />}
                onAdd={addCourseStop}
                canAdd={canAddCourse}
                dayNumber={selectedThemeDay + 1}
              /> : <>
              <div className="course-multi-course-tabs" role="tablist" aria-label={t("복합 코스 목록")}>
                {multiPlaceCourses.map((course) => <button key={course.id} type="button" role="tab" aria-selected={activeMultiCourseId === course.id} className={activeMultiCourseId === course.id ? "is-active" : ""} onClick={() => selectCourseView("multi", course.id)}><strong>{course.title}</strong><small>{course.district} · {course.theme} · {t("관광지 {{count}}곳", { count: course.place_items.length })}</small></button>)}
              </div>
              {multiPlaceCourses.filter((course) => course.id === activeMultiCourseId).map((course) => <div className="course-multi-selected-panel" role="tabpanel" key={course.id}>{renderCourseCards([course])}</div>)}
              </>}
            </section>}
            <p className="course-season-note">{t("입력한 여행 날짜의 계절에 어울리는 코스를 먼저 추천합니다.")}</p>
          </section>
        )}

        {!searching && !error && hasSearched && availableCourses.length === 0 && <p className="course-results__empty">{t(!includeAddedCourses && addedStops.length > 0 ? "일정에 추가한 코스를 제외한 검색 결과가 없습니다. 이미 추가한 코스를 포함해서 다시 검색하거나 검색 조건을 바꿔 주세요." : "검색 조건에 맞는 코스를 찾지 못했습니다. 구군이나 테마를 넓혀 다시 검색해 보세요.")}</p>}
    </>;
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
            <div><p className="recommended-courses-page__eyebrow">{t("BUSAN THEMED TRIPS")}</p><h2 id="theme-itinerary-title">{t(themeStep === 3 ? "계산한 테마 일정" : "테마 코스 일정")}</h2>{themeStep !== 3 && <p>{t("이동 시간 포함 · 장소 좌표 기반 도보 추정")}</p>}</div>
          </div>
          <ol className="theme-wizard-progress" aria-label={t("일정 설정 단계")}>
            {themeSteps.map((label, index) => <li key={label} className={themeStep === index ? "is-active" : index < furthestThemeStep || (index === 3 && themeItinerary) ? "is-complete" : ""}>
              <button type="button" aria-current={themeStep === index ? "step" : undefined} disabled={!canNavigateThemeStep(index)} onClick={() => { if (index !== themeStep && canNavigateThemeStep(index)) changeThemeStep(index); }}><span>{index + 1}</span>{t(label)}</button>
            </li>)}
          </ol>
          <div className="theme-wizard-step-heading">
            <h3 className="theme-wizard-title" ref={themeStepHeading} tabIndex={-1}>{t(themeSteps[themeStep])}</h3>
            {themeStep === 2 && <label className="course-search__include-added"><input type="checkbox" checked={includeAddedCourses} onChange={(event) => setIncludeAddedCourses(event.target.checked)} disabled={searching || themePlanBusy} /><span>{t("추가한 코스 포함")}</span></label>}
          </div>
          <div hidden={themeStep !== 0}>
            <TripDateCalendar key={themeResetVersion} startDate={themeStartDate} endDate={themeEndDate} onChange={updateThemeDateRange} onPendingChange={setDateSelectionPending} />
          </div>
          {automaticPlanning && automaticProgress && <p className="theme-auto-progress" role="status">{automaticProgress.completed === automaticProgress.total ? t("코스 추천 완료 · 일정을 정리하는 중…") : t("{{day}}일차 추천 중 · {{completed}}/{{total}}일 완료", { day: automaticProgress.dayIndex + 1, completed: automaticProgress.completed, total: automaticProgress.total })}</p>}
          <div className={themeStep === 1 ? "theme-day-list theme-day-list--time" : "theme-day-list"} hidden={themeStep !== 1 && themeStep !== 2} inert={themePlanBusy}>
          {themeStep === 1 && <>
            <div className="theme-time-toolbar"><button type="button" className="theme-wizard-back" disabled={!themeDays[0].start_time || !themeDays[0].arrival_by || themeDays[0].start_time >= themeDays[0].arrival_by} onClick={() => {
              const { start_time, arrival_by } = themeDays[0];
              setThemeDays((current) => current.map((day) => ({ ...day, start_time, arrival_by })));
              setThemeItinerary(null);
              setThemeStepError("");
            }}>{t("1일차 시간을 모든 날짜에 적용")}</button></div>
          </>}
          {visibleThemeDays.map((day, visibleIndex) => { const dayIndex = themePage * 5 + visibleIndex; return <section className={`itinerary-day${themeStep === 2 ? " theme-day-accordion" : ""}`} key={day.date}>
            <div className="itinerary-day__heading"><h3>{themeStep === 2 ? <button type="button" className="theme-day-toggle" id={`theme-day-toggle-${dayIndex}`} aria-expanded={isThemeDayOpen && selectedThemeDay === dayIndex} aria-controls={`theme-day-panel-${dayIndex}`} disabled={searching} onClick={() => selectThemeDay(dayIndex, selectedThemeDay === dayIndex ? !isThemeDayOpen : true)}>
              <span><strong>{t("{{count}}일차", { count: dayIndex + 1 })}</strong><span className="theme-day-date">{new Intl.DateTimeFormat(i18n.resolvedLanguage || i18n.language || "ko", { month: "short", day: "numeric", weekday: "short" }).format(new Date(`${day.date}T12:00:00`))}</span></span>
              {day.stops.length > 0 && <span className="theme-day-toggle__course" title={[...new Set(day.stops.map((stop) => typeof stop.source_course_title === "string" ? stop.source_course_title : stop.name))].join(" · ")}>{[...new Set(day.stops.map((stop) => typeof stop.source_course_title === "string" ? stop.source_course_title : stop.name))].join(" · ")}</span>}
              <span className="theme-day-toggle__summary"><span>{automaticPlanning && automaticProgress?.dayIndex === dayIndex && !day.stops.length ? t("추천 중…") : day.stops.length > 0 ? t("관광지 {{count}}곳", { count: day.stops.reduce((total, stop) => total + (stop.place_details?.length || 1), 0) }) : `${day.start_time} ~ ${day.arrival_by}`}</span><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></span>
            </button> : <><strong>{t("{{count}}일차", { count: dayIndex + 1 })}</strong><span className="theme-day-date">{new Intl.DateTimeFormat(i18n.resolvedLanguage || i18n.language || "ko", { month: "short", day: "numeric", weekday: "short" }).format(new Date(`${day.date}T12:00:00`))}</span></>}</h3></div>
            <div className="theme-itinerary-day__fields" hidden={themeStep !== 1}>
              <div className="theme-time-field"><span>{t("출발 시각")}</span><TimeField label={`${t("{{count}}일차", { count: dayIndex + 1 })} ${t("출발 시각")}`} value={day.start_time} onChange={(value) => { setThemeDays((current) => current.map((item, index) => index === dayIndex ? { ...item, start_time: value } : item)); setThemeItinerary(null); }} /></div>
              <div className="theme-time-field"><span>{t("도착 희망 시각")}</span><TimeField label={`${t("{{count}}일차", { count: dayIndex + 1 })} ${t("도착 희망 시각")}`} value={day.arrival_by} onChange={(value) => { setThemeDays((current) => current.map((item, index) => index === dayIndex ? { ...item, arrival_by: value } : item)); setThemeItinerary(null); }} /></div>
            </div>
            {themeStep === 2 && <div id={`theme-day-panel-${dayIndex}`} role="region" aria-labelledby={`theme-day-toggle-${dayIndex}`} hidden={!isThemeDayOpen || selectedThemeDay !== dayIndex} className="theme-day-panel">
            {day.stops.length > 0 && <ol className="itinerary-stop-list">{day.stops.map((stop, stopIndex) => <li key={`${stop.name}-${stopIndex}`}><strong>{stop.name}</strong><span>{(stop.place_details?.length > 1 ? stop.place_details.map((place) => place.name).join(" → ") : stop.address) || t("주소를 확인합니다")}</span><label><span>{t("체류 분")}</span><input type="number" min="5" max="1440" step="5" value={stop.visit_minutes} onChange={(event) => updateThemeStop(dayIndex, stopIndex, "visit_minutes", event.target.value)} /></label><button type="button" className="itinerary-link-button" onClick={() => { setThemeDays((current) => current.map((item, index) => index === dayIndex ? { ...item, stops: item.stops.filter((_, itemIndex) => itemIndex !== stopIndex) } : item)); setThemeItinerary(null); }}>{t("삭제")}</button></li>)}</ol>}
            {isThemeDayOpen && selectedThemeDay === dayIndex && renderThemeSearchPanel()}
            </div>}
          </section>; })}
          {themePageCount > 1 && <nav className="theme-itinerary-pagination" aria-label={t("일정 페이지") }><button type="button" onClick={() => { const nextPage = Math.max(0, themePage - 1); setThemePage(nextPage); selectThemeDay(nextPage * 5, false); }} disabled={searching || themePage === 0}>{t("이전")}</button><span>{themePage + 1} / {themePageCount}</span><button type="button" onClick={() => { const nextPage = Math.min(themePageCount - 1, themePage + 1); setThemePage(nextPage); selectThemeDay(nextPage * 5, false); }} disabled={searching || themePage >= themePageCount - 1}>{t("다음")}</button></nav>}
        </div>
        <div hidden={themeStep !== 2}>
        <div className="theme-wizard-actions"><button className="theme-wizard-back" type="button" onClick={() => changeThemeStep(1)} disabled={searching || themePlanBusy}>{t("이전")}</button>
        <button className="course-search__submit itinerary-builder__submit" type="button" onClick={handleThemePlan} disabled={themePlanBusy || searching}>{automaticPlanning ? t("자동 추천 중…") : checkingPlaceDetails ? t("장소 정보 확인 중…") : t("다음")}</button></div>
        {themePlanBusy && !automaticPlanning && <p className="course-search__hint" role="status">{t(automaticPlanning ? "자동 추천 중입니다. 시간이 다소 소요될 수 있으며, 일정 수정과 단계 이동은 완료 후 이용해 주세요." : "장소 정보 확인 중…")}</p>}
        {showAutomaticPlanConfirm && <ConfirmAutomaticPlan onYes={recommendMissingThemeDays} onNo={() => setShowAutomaticPlanConfirm(false)} />}
        {themePlanningError && <p className="course-search__error" role="alert">{themePlanningError}</p>}

        </div>
        <div className="theme-final-itinerary" hidden={themeStep !== 3}>
        {themeItinerary && <p className="course-season-note">{t("코스당 기본 체류 90분(시간에 따라 60분), 장소 간 이동 30분을 적용합니다. 점심 12~14시·저녁 18~19시는 일정에서 제외합니다.")}</p>}
        {themeItinerary && <section className="itinerary-results" aria-label={t("계산한 테마 일정")} aria-live="polite">{themeItinerary.map((day) => <article className="itinerary-result-day" key={day.date}><div className="itinerary-result-day__heading"><h3>{day.date} · {t("{{count}}일차", { count: day.day })}</h3><strong>{t("예상 종료 {{time}}", { time: day.finish_time })}</strong></div><ol className="theme-itinerary-schedule">{[...day.schedule.map((stop, index) => ({ time: stop.arrival, content: <ItineraryPlaceDetails key={`stop-${index}`} stop={stop} /> })), ...(day.breaks || []).map((meal, index) => ({ time: meal.start_time, content: <li className="theme-itinerary-meal" key={`meal-${index}`}><time>{meal.start_time} ~ {meal.end_time}</time><span>{t(meal.name)}</span></li> }))].sort((a, b) => a.time.localeCompare(b.time)).map((item) => item.content)}</ol></article>)}</section>}
          {themeSaveStatus && themeSaveStatus !== "saved" && <p className="course-search__error" role="status">{t(themeSaveStatus === "reset-failed" ? "저장된 일정을 초기화하지 못했습니다. 브라우저의 저장 공간 설정을 확인해 주세요." : "일정을 임시 저장하지 못했습니다. 브라우저의 저장 공간 설정을 확인해 주세요.")}</p>}
          <div className="theme-wizard-actions theme-final-itinerary__actions"><button className="theme-wizard-back theme-reset-button" type="button" onClick={resetThemeItinerary}>{t("초기화")}</button><button className="theme-wizard-back" type="button" onClick={() => changeThemeStep(2)}>{t("이전")}</button></div>
        </div>
        {themeStepError && <p className="course-search__error" role="alert">{themeStepError}</p>}
        {themeStep < 2 && <div className="theme-wizard-actions">
          {themeStep > 0 && <button className="theme-wizard-back" type="button" onClick={() => changeThemeStep(themeStep - 1)}>{t("이전")}</button>}
          <button className="course-search__submit" type="button" onClick={() => changeThemeStep(themeStep + 1)} disabled={themeStep === 0 && dateSelectionPending}>{t("다음")}</button>
        </div>}
        </section>
      )}

      <section className="itinerary-builder" aria-labelledby="itinerary-builder-title" hidden={!isTransitTab}>
        <div className="itinerary-builder__heading">
          <div>
            <p className="recommended-courses-page__eyebrow">{t("BUSAN TRANSIT PLANNER")}</p>
            <h2 id="itinerary-builder-title">{t("대중교통으로 일정 짜기")}</h2>
            <p>{t("지하철 운행 시각을 사용하고, 역과 장소 사이 도보 시간은 거리별 추정값을 적용합니다.")}</p>
            <p>{t("부산 버스 노선과 지하철 시간표를 비교합니다. 버스 운행·대기 시간은 추정값이며 실시간 도착정보는 반영하지 않습니다.")}</p>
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
              {day.stops.length > 0 && <TransitStopList
                stops={day.stops} disabled={planning}
                onUpdate={(stopIndex, field, value) => updateStop(dayIndex, stopIndex, field, value)}
                onReorder={(from, to) => reorderStops(dayIndex, from, to)}
                onRemove={(stopIndex) => removeStop(dayIndex, stopIndex)}
              />}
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
        <section className="itinerary-results transit-itinerary-results" aria-live="polite">
          <div className="itinerary-results__heading">
            <div>
              <h2>{t("대중교통 일정")}</h2>
            </div>
          </div>
          {itinerary.subway_timetable?.reference_date && <p>{t("저장된 지하철 시간표 기준: {{date}}. 실시간 운행 시각과 다를 수 있습니다.", { date: itinerary.subway_timetable.reference_date })}</p>}
          <p>{t(itinerary.bus_routing?.status === "ready"
            ? "버스 시각은 배차간격과 이동거리로 추정합니다. 도보는 직선거리 기준이며 실제 보행 경로와 경사를 반영하지 않습니다."
            : "버스 노선 데이터가 없거나 오래되어 현재 결과는 지하철과 도보만 고려했습니다.")}</p>
          {itinerary.bus_routing?.excluded_routes?.length > 0 && <p>{t("운행 정보가 부족한 일부 버스 노선은 경로 계산에서 제외됩니다.")}</p>}
          {itinerary.days.map((day) => (
            <article className="itinerary-result-day" key={`${day.date}-${day.day}`}>
              <div className="itinerary-result-day__heading">
                <h3>{day.date} · {t("{{count}}일차", { count: day.day })}</h3>
                <div className="transit-day-arrival"><span className={day.on_time ? "is-on-time" : "is-late"}>{day.on_time ? t("희망 시각 내 도착 예상") : t("희망 시각 초과 예상")}</span><strong>{t("예상 도착")} <time>{day.arrival_time}</time></strong></div>
              </div>
              <ol className="itinerary-result-segments">
                {day.segments.map((segment, segmentIndex) => (
                  <li key={`${segment.from}-${segment.to}-${segmentIndex}`}>
                    <div className="itinerary-result-segment__heading"><strong>{segment.from} → {segment.to}</strong><span>{t("예상 도착 {{time}}", { time: segment.arrival_time })}</span></div>
                    {segment.journey ? <TransitJourney journey={segment.journey} /> : segment.mode === "walk" ? (
                      <TransitJourney journey={[{
                        kind: "walk", from_name: segment.from, to_name: segment.to,
                        departure_time: segment.departure_time, arrival_time: segment.arrival_time,
                        minutes: segment.walk_estimate_minutes, distance_m: segment.distance_m,
                      }]} />
                    ) : <div className="itinerary-station-summary">
                      <div className="transit-station"><span className="transit-station__label">{t("출발역")}</span><div><strong>{segment.start_station}역</strong><span className="transit-station__time">{t("열차 {{time}} 출발", { time: segment.departure_time })}</span><p>{segment.start_station_distance_m}m · {t("역까지 약 {{count}}분 (추정)", { count: segment.start_walk_estimate_minutes })}</p></div></div>
                      <div className="transit-station"><span className="transit-station__label">{t("도착역")}</span><div><strong>{segment.end_station}역</strong><span className="transit-station__time">{t("열차 {{time}} 도착", { time: segment.train_arrival_time })}</span><p>{segment.end_station_distance_m}m · {t("목적지까지 약 {{count}}분 (추정)", { count: segment.end_walk_estimate_minutes })}</p></div></div>
                    </div>}
                    {segment.rides?.length > 0 && (
                      <ol className="itinerary-transfer-list" aria-label={t("지하철 탑승 구간")}>
                        {segment.rides.map((ride, rideIndex) => (
                          <li key={`${ride.line_id}-${ride.train_no}-${rideIndex}`}>
                            <strong>{t("{{line}}호선", { line: ride.line_id.replace("L", "") })} · {ride.from_name}역 → {ride.to_name}역</strong>
                            <span>{ride.departure_time} → {ride.arrival_time}</span>
                          </li>
                        ))}
                      </ol>
                    )}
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
                  <div className="transit-recommendations-heading"><h4>{t("추가로 들러볼 곳")}</h4><span>{t("여유 {{count}}분", { count: day.free_minutes })}</span></div>
                  <p>{t("추가 이동이 적은 순으로 추천합니다. 체류시간은 포함하며 운영 정보는 방문 전에 확인해 주세요.")}</p>
                  <ul>
                    {day.recommendations.map((suggestion) => (
                      <li key={`${suggestion.id}-${suggestion.name}`}>
                        <div>
                          <strong>{suggestion.name}</strong>
                          <span>{suggestion.theme}{suggestion.description && suggestion.description !== suggestion.name ? ` · ${suggestion.description}` : ""}</span>
                          {Number.isFinite(suggestion.additional_travel_minutes) && <span className="transit-suggestion__impact">
                            <span>{t(suggestion.additional_travel_minutes < 0 ? "이동 시간 약 {{count}}분 단축" : "추가 이동 약 {{count}}분", { count: Math.abs(suggestion.additional_travel_minutes) })}</span>
                            <span>{t("체류 {{count}}분", { count: suggestion.visit_minutes })}</span>
                            <span>{t("추가 후 최종 도착 {{time}}", { time: suggestion.arrival_with_stop_time })}</span>
                          </span>}
                          {suggestion.insert_after && suggestion.insert_before && <span className="transit-suggestion__position">{suggestion.insert_after} → {suggestion.name} → {suggestion.insert_before}</span>}
                        </div>
                        <button type="button" onClick={() => addSuggestedStop(day.day - 1, suggestion)} disabled={planning || days[day.day - 1]?.stops.length >= 8}>{t("경유지로 추가")}</button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </article>
          ))}
        </section>
      )}

        </div>
      </div>
    </article>
  );
}

export default VisitorsRecommendedCourses;
