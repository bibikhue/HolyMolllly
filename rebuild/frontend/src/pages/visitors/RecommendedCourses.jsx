import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { publicApi } from "../../apis/request.js";
import "./RecommendedCourses.css";

function getRequestError(error, fallback) {
  return error.response?.data?.detail || error.response?.data?.message || fallback;
}

function VisitorsRecommendedCourses() {
  const { t, i18n } = useTranslation();
  const [options, setOptions] = useState({ districts: [], themes: [] });
  const [district, setDistrict] = useState("");
  const [theme, setTheme] = useState("");
  const [question, setQuestion] = useState("");
  const [courses, setCourses] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [analyticsContextual, setAnalyticsContextual] = useState(false);
  const [analyticsNote, setAnalyticsNote] = useState("");
  const [answer, setAnswer] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [searching, setSearching] = useState(false);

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
    setError("");
    setAnalytics(null);
    setAnalyticsContextual(false);
    setAnalyticsNote("");
    setAnswer("");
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
      setAnalytics(data.analytics || null);
      setAnalyticsContextual(Boolean(data.analytics_contextual));
      setAnalyticsNote(data.analytics_note || "");
      setAnswer(data.answer || "");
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

  return (
    <main className="recommended-courses-page">
      <header className="recommended-courses-page__intro">
        <p className="recommended-courses-page__eyebrow">BUSAN THEMED TRIPS</p>
        <h1>{t("부산 테마 코스 찾기")}</h1>
        <p>{t("구군과 여행 테마를 고르고 원하는 여행 방식을 적어 보세요.")}</p>
      </header>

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

      {courses.length > 0 && (
        <section className="course-results" aria-live="polite">
          <div className="course-results__heading">
            <div>
              <p className="recommended-courses-page__eyebrow">
                {t("코스 정보 출처: 부산 테마 여행 CSV")}
              </p>
              <h2>{t("추천 코스")}</h2>
            </div>
            <span className="course-results__count">{courses.length}</span>
          </div>

          {answer && <p className="course-results__answer">{answer}</p>}

          <div className="course-results__list">
            {courses.map((course) => (
              <article className="course-card" key={course.id}>
                {course.image && (
                  <img
                    className="course-card__image"
                    src={course.image}
                    alt=""
                    loading="lazy"
                  />
                )}
                <div className="course-card__body">
                  <div className="course-card__tags">
                    <span>{course.district}</span>
                    <span>{course.theme}</span>
                  </div>
                  <h3>{course.title}</h3>
                  {(course.headline || course.subtitle) && (
                    <p className="course-card__headline">
                      {[course.headline, course.subtitle].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {course.description && (
                    <p className="course-card__description">
                      {course.description}
                    </p>
                  )}
                  {course.places && (
                    <div className="course-card__section">
                      <strong>{t("장소")}</strong>
                      <ol className="course-card__places">
                        {course.places
                          .split(/[,，→\n]+/)
                          .map((place) => place.trim())
                          .filter(Boolean)
                          .map((place, index) => (
                            <li key={`${course.id}-${index}`}>{place}</li>
                          ))}
                      </ol>
                    </div>
                  )}
                  <div className="course-card__details">
                    {course.address && (
                      <p>
                        <strong>{t("주소")}</strong> {course.address}
                      </p>
                    )}
                    {course.transit && (
                      <p>
                        <strong>{t("교통 안내")}</strong> {course.transit}
                      </p>
                    )}
                    {(course.operating_hours || course.usage_day) && (
                      <p>
                        <strong>{t("운영 시간")}</strong>{" "}
                        {[course.usage_day, course.operating_hours]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                  {course.homepage && (
                    <a
                      className="course-card__link"
                      href={course.homepage}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("홈페이지 열기")}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {analytics && (
        <aside className="course-analytics">
          <p className="course-analytics__label">
            {t(analyticsContextual ? "함께 보는 관광 통계" : "질문 관련 관광 통계")}
          </p>
          <h2>{analytics.title}</h2>
          <div className="course-analytics__rows">
            {(analytics.rows || []).map((row, index) => (
              <p key={`${analytics.source}-${index}`}>
                {Object.entries(row)
                  .slice(0, 4)
                  .map(([key, value]) => `${key}: ${value}`)
                  .join(" · ")}
              </p>
            ))}
          </div>
        </aside>
      )}
      {analyticsNote && (
        <p className="course-search__hint" role="status">
          {t(analyticsNote)}
        </p>
      )}
      {!searching && !error && hasSearched && courses.length === 0 && (
        <p className="course-results__empty">
          {t("검색 조건에 맞는 코스를 찾지 못했습니다. 구군이나 테마를 넓혀 다시 검색해 보세요.")}
        </p>
      )}
    </main>
  );
}

export default VisitorsRecommendedCourses;
