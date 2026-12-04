import { useEffect, useMemo, useState } from "react";
import { getMonthlyVisitsByCountry, getVisitsByCountry } from "../../apis/admin";
import LoadingSpinner from "../../components/LoadingSpinner";

function average(values) {
  if (!values.length) return null;
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function monthLabel(month) {
  return `${month}월`;
}

function formatVisitors(value, { signed = false } = {}) {
  if (!Number.isFinite(value)) return "자료 없음";
  const rounded = Math.round(value);
  const sign = signed && rounded > 0 ? "+" : "";
  return `${sign}${rounded.toLocaleString("ko-KR")}명`;
}

export default function VisitorTrendPanel() {
  const [countryList, setCountryList] = useState(null);
  const [countryFailure, setCountryFailure] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [monthlyResult, setMonthlyResult] = useState(null);
  const [monthlyFailure, setMonthlyFailure] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getVisitsByCountry({}, controller.signal)
      .then(({ data }) => {
        setCountryList(data);
        setCountryCode((current) => current || data.data[0]?.country_cd || "");
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setCountryFailure(error.response?.data?.detail || "국가 목록을 불러오지 못했습니다.");
        }
      });
    return () => controller.abort();
  }, [retry]);

  const availablePeriod = countryList?.data || [];
  const firstAvailableMonth = countryList?.start_ym || "";
  const latestAvailableMonth = countryList?.end_ym || "";
  const startMonth = firstAvailableMonth;
  const endMonth = latestAvailableMonth;
  const queryKey = `${countryCode}:${startMonth}:${endMonth}:${retry}`;
  useEffect(() => {
    if (!countryCode || !startMonth || !endMonth) return undefined;
    const controller = new AbortController();
    getMonthlyVisitsByCountry({ start_ym: startMonth, end_ym: endMonth, country_cd: countryCode }, controller.signal)
      .then(({ data }) => setMonthlyResult({ key: queryKey, rows: data.data }))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setMonthlyFailure({ key: queryKey, message: error.response?.data?.detail || "월별 방문객 데이터를 불러오지 못했습니다." });
        }
      });
    return () => controller.abort();
  }, [countryCode, endMonth, startMonth, queryKey]);

  const countryData = availablePeriod.find((country) => country.country_cd === countryCode);
  const months = useMemo(() => Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, "0")), []);
  const rows = monthlyResult?.key === queryKey ? monthlyResult.rows : [];
  const monthlyValues = months.map((month) => {
    const yearlyValues = new Map(rows
      .filter((row) => row.base_ym.slice(-2) === month && row.tourist_cnt != null)
      .map((row) => [row.base_ym.slice(0, 4), Number(row.tourist_cnt)])
      .filter(([, count]) => Number.isFinite(count)));
    const comparableYears = [...yearlyValues.keys()]
      .filter((year) => yearlyValues.has(String(Number(year) - 1)))
      .sort((left, right) => Number(right) - Number(left));
    const comparisonYear = comparableYears[0];
    const currentCount = comparisonYear ? yearlyValues.get(comparisonYear) : null;
    const previousCount = comparisonYear ? yearlyValues.get(String(Number(comparisonYear) - 1)) : null;
    const deviation = Number.isFinite(currentCount) && Number.isFinite(previousCount)
      ? currentCount - previousCount
      : null;
    const deviationPercent = Number.isFinite(deviation) && previousCount !== 0
      ? (deviation / previousCount) * 100
      : null;
    return {
      month,
      value: average([...yearlyValues.values()]),
      deviation,
      deviationPercent,
    };
  });
  const overallAverage = average(monthlyValues.map(({ value }) => value).filter(Number.isFinite));
  const loading = !countryFailure && (!countryList || (countryCode && startMonth && endMonth && monthlyResult?.key !== queryKey && monthlyFailure?.key !== queryKey));
  const error = countryFailure || (monthlyFailure?.key === queryKey ? monthlyFailure.message : "");

  return (
    <aside className="calendar-visitors" aria-labelledby="calendar-visitors-title" aria-busy={loading}>
      <header className="calendar-visitors__header">
        <div>
          <h2 id="calendar-visitors-title">성수기·비수기 달력</h2>
          <small className="calendar-visitors__subtitle">전체 연도 월평균</small>
        </div>
      </header>
      <div className="calendar-visitors__filters">
        <label>국가
          <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)} disabled={!availablePeriod.length}>
            {availablePeriod.map((country) => <option key={country.country_cd} value={country.country_cd}>{country.country_nm}</option>)}
          </select>
        </label>
      </div>
      {loading ? <div className="calendar-visitors__state"><LoadingSpinner label="방문객 데이터를 불러오는 중입니다." /></div> : error ? (
        <div className="calendar-visitors__state" role="alert"><p>{error}</p><button type="button" onClick={() => { setCountryFailure(""); setMonthlyFailure(null); setRetry((value) => value + 1); }}>다시 불러오기</button></div>
      ) : (
        <>
          <div className="calendar-visitors__summary">
            <span>{countryData?.country_nm || "선택 국가"} · {startMonth.slice(0, 4)}~{endMonth.slice(0, 4)}년</span>
            <strong>12개월 평균 {formatVisitors(overallAverage)}</strong>
          </div>
          <div className="visitor-month-grid">
            {monthlyValues.map(({ month, value, deviation, deviationPercent }) => {
              const trend = !Number.isFinite(deviation)
                ? "missing"
                : deviation > 0 ? "up" : deviation < 0 ? "down" : "equal";
              return (
                <div className={`visitor-month visitor-month--${trend}`} key={month}>
                  <span className="visitor-month__label">{monthLabel(month)}</span>
                  <div className="visitor-month__value">
                    <span className="visitor-month__trend" aria-label={trend}>
                      {trend === "up" ? (
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                          <path d="M2 30 9 20" strokeWidth="6" />
                          <path d="M9 20 18 23" strokeWidth="4.2" />
                          <path d="M18 23 30 11" strokeWidth="3" />
                          <path d="M22 11 30 11 30 19" strokeWidth="1.6" />
                        </svg>
                      ) : trend === "down" ? (
                        <svg viewBox="0 0 32 32" aria-hidden="true">
                          <path d="M2 2 9 12" strokeWidth="6" />
                          <path d="M9 12 18 9" strokeWidth="4.2" />
                          <path d="M18 9 30 21" strokeWidth="3" />
                          <path d="M22 21 30 21 30 13" strokeWidth="1.6" />
                        </svg>
                      ) : trend === "equal" ? "→" : "—"}
                    </span>
                    <span className="visitor-month__average">
                      <strong>{formatVisitors(value)}</strong>
                      <small className="visitor-month__percent">전년 대비 {Number.isFinite(deviationPercent) ? `${deviationPercent > 0 ? "+" : ""}${deviationPercent.toFixed(1)}%` : "—"}</small>
                    </span>
                  </div>
                  <span className="visitor-month__deviation">
                    <span>편차</span>
                    <span>{formatVisitors(deviation, { signed: true })}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </aside>
  );
}
