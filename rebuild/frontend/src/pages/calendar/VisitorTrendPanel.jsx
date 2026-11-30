import { useEffect, useMemo, useState } from "react";
import { getMonthlyVisitsByCountry, getVisitsByCountry } from "../../apis/admin";
import LoadingSpinner from "../../components/LoadingSpinner";

function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function monthLabel(yearMonth) {
  return `${yearMonth.slice(-2)}월`;
}

function formatVisitors(value) {
  return value === null ? "자료 없음" : `${Math.round(value).toLocaleString("ko-KR")}명`;
}

export default function VisitorTrendPanel() {
  const [countryList, setCountryList] = useState(null);
  const [countryFailure, setCountryFailure] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [monthlyResult, setMonthlyResult] = useState(null);
  const [monthlyFailure, setMonthlyFailure] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getVisitsByCountry({}, controller.signal)
      .then(({ data }) => {
        setCountryList(data);
        setCountryCode((current) => current || data.data[0]?.country_cd || "");
        setSelectedYear((current) => current || data.end_ym?.slice(0, 4) || "");
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setCountryFailure(error.response?.data?.detail || "국가 목록을 불러오지 못했습니다.");
        }
      });
    return () => controller.abort();
  }, [retry]);

  const startMonth = selectedYear ? `${selectedYear}-01` : "";
  const endMonth = selectedYear ? `${selectedYear}-12` : "";
  const queryKey = `${countryCode}:${selectedYear}:${retry}`;
  useEffect(() => {
    if (!countryCode || !selectedYear) return undefined;
    const controller = new AbortController();
    getMonthlyVisitsByCountry({ start_ym: startMonth, end_ym: endMonth, country_cd: countryCode }, controller.signal)
      .then(({ data }) => setMonthlyResult({ key: queryKey, rows: data.data }))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setMonthlyFailure({ key: queryKey, message: error.response?.data?.detail || "월별 방문객 데이터를 불러오지 못했습니다." });
        }
      });
    return () => controller.abort();
  }, [countryCode, selectedYear, endMonth, startMonth, queryKey]);

  const availablePeriod = countryList?.data || [];
  const firstAvailableMonth = countryList?.start_ym || "";
  const latestAvailableMonth = countryList?.end_ym || "";
  const years = firstAvailableMonth && latestAvailableMonth
    ? Array.from({ length: Number(latestAvailableMonth.slice(0, 4)) - Number(firstAvailableMonth.slice(0, 4)) + 1 }, (_, index) => String(Number(firstAvailableMonth.slice(0, 4)) + index))
    : [];
  const countryData = availablePeriod.find((country) => country.country_cd === countryCode);
  const months = useMemo(() => selectedYear ? Array.from({ length: 12 }, (_, index) => `${selectedYear}-${String(index + 1).padStart(2, "0")}`) : [], [selectedYear]);
  const rows = monthlyResult?.key === queryKey ? monthlyResult.rows : [];
  const values = new Map(rows.map((row) => [row.base_ym, Number(row.tourist_cnt)]));
  const monthlyValues = months.map((month) => ({ month, value: values.has(month) ? values.get(month) : null }));
  const monthlyMedian = median(monthlyValues.map(({ value }) => value).filter(Number.isFinite));
  const loading = !countryFailure && (!countryList || (countryCode && selectedYear && monthlyResult?.key !== queryKey && monthlyFailure?.key !== queryKey));
  const error = countryFailure || (monthlyFailure?.key === queryKey ? monthlyFailure.message : "");

  return (
    <aside className="calendar-visitors" aria-labelledby="calendar-visitors-title" aria-busy={loading}>
      <header className="calendar-visitors__header">
        <div><p>DB 월별 방문객 통계</p><h2 id="calendar-visitors-title">국가별 월별 증감</h2></div>
      </header>
      <div className="calendar-visitors__filters">
        <label>국가
          <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)} disabled={!availablePeriod.length}>
            {availablePeriod.map((country) => <option key={country.country_cd} value={country.country_cd}>{country.country_nm}</option>)}
          </select>
        </label>
        <label>연도
          <select value={selectedYear} onChange={(event) => setSelectedYear(event.target.value)} disabled={!years.length}>
            {years.map((year) => <option key={year} value={year}>{year}년</option>)}
          </select>
        </label>
      </div>
      {loading ? <div className="calendar-visitors__state"><LoadingSpinner label="방문객 데이터를 불러오는 중입니다." /></div> : error ? (
        <div className="calendar-visitors__state" role="alert"><p>{error}</p><button type="button" onClick={() => { setCountryFailure(""); setMonthlyFailure(null); setRetry((value) => value + 1); }}>다시 불러오기</button></div>
      ) : (
        <>
          <div className="calendar-visitors__summary">
            <span>{countryData?.country_nm || "선택 국가"} · {selectedYear}년</span>
            <strong>중앙값 {formatVisitors(monthlyMedian)}</strong>
          </div>
          <p className="calendar-visitors__guide">해당 연도에서 데이터가 있는 월의 중앙값보다 많으면 ↗, 적으면 ↘로 표시합니다.</p>
          <div className="visitor-month-grid">
            {monthlyValues.map(({ month, value }) => {
              const trend = value === null || monthlyMedian === null ? "missing" : value > monthlyMedian ? "up" : value < monthlyMedian ? "down" : "equal";
              const arrow = { up: "↗", down: "↘", equal: "→", missing: "—" }[trend];
              const status = { up: "중앙값 초과", down: "중앙값 미만", equal: "중앙값", missing: "자료 없음" }[trend];
              return (
                <div className={`visitor-month visitor-month--${trend}`} key={month}>
                  <span className="visitor-month__label">{monthLabel(month)}</span>
                  <span className="visitor-month__trend" aria-label={status}>{arrow}</span>
                  <strong>{formatVisitors(value)}</strong>
                  <span className="visitor-month__status">{status}</span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </aside>
  );
}
