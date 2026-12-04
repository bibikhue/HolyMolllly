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
    const yearlyValues = rows
      .filter((row) => row.base_ym.slice(-2) === month && row.tourist_cnt != null)
      .map((row) => Number(row.tourist_cnt))
      .filter(Number.isFinite);
    return { month, value: average(yearlyValues) };
  });
  const overallAverage = average(monthlyValues.map(({ value }) => value).filter(Number.isFinite));
  const loading = !countryFailure && (!countryList || (countryCode && startMonth && endMonth && monthlyResult?.key !== queryKey && monthlyFailure?.key !== queryKey));
  const error = countryFailure || (monthlyFailure?.key === queryKey ? monthlyFailure.message : "");

  return (
    <aside className="calendar-visitors" aria-labelledby="calendar-visitors-title" aria-busy={loading}>
      <header className="calendar-visitors__header">
        <div><p>DB 월별 방문객 통계</p><h2 id="calendar-visitors-title">성수기·비수기 달력</h2></div>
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
          <p className="calendar-visitors__guide">각 달의 전체 연도 평균을 12개월 평균과 비교합니다.</p>
          <div className="visitor-month-grid">
            {monthlyValues.map(({ month, value }) => {
              const deviation = Number.isFinite(value) && Number.isFinite(overallAverage) ? value - overallAverage : null;
              const deviationPercent = Number.isFinite(deviation) && overallAverage !== 0 ? (deviation / overallAverage) * 100 : null;
              const trend = !Number.isFinite(value) || !Number.isFinite(overallAverage)
                ? "missing"
                : value > overallAverage ? "up" : value < overallAverage ? "down" : "equal";
              const arrow = { up: "↗", down: "↘", equal: "→", missing: "—" }[trend];
              return (
                <div className={`visitor-month visitor-month--${trend}`} key={month}>
                  <span className="visitor-month__label">{monthLabel(month)}</span>
                  <span className="visitor-month__trend" aria-label={trend}>{arrow}</span>
                  <strong>{formatVisitors(value)}</strong>
                  <span className="visitor-month__median">
                    <span>편차 {formatVisitors(deviation, { signed: true })}</span>
                    <span>({Number.isFinite(deviationPercent) ? `${deviationPercent > 0 ? "+" : ""}${deviationPercent.toFixed(1)}%` : "—"})</span>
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
