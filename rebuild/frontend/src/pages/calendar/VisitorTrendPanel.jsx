import { useEffect, useState } from "react";
import { getMonthlyVisitsByCountry, getVisitsByCountry } from "../../apis/admin";
import LoadingSpinner from "../../components/LoadingSpinner";
import trendArrowUp from "../../assets/trend-arrow-up.svg";
import trendArrowDown from "../../assets/trend-arrow-down.svg";
import { average, getMonthlyVisitorStats, VISITOR_STATISTICS_START_MONTH } from "./visitorTrendData.js";

function monthLabel(month) {
  return `${month}월`;
}

function getSeason(value, monthlyValues) {
  const monthlyAverage = monthlyValues.map(({ value: monthValue }) => monthValue).filter(Number.isFinite);
  const overallAverage = average(monthlyAverage);
  if (!Number.isFinite(value) || !Number.isFinite(overallAverage)) return "확인 필요";
  return value >= overallAverage ? "성수기" : "비수기";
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
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setCountryFailure(error.response?.data?.detail || "국가 목록을 불러오지 못했습니다.");
        }
      });
    return () => controller.abort();
  }, [retry]);

  const availablePeriod = (countryList?.data || []).filter(({ country_nm }) => country_nm?.trim() !== "기타");
  const firstAvailableMonth = countryList?.start_ym || "";
  const latestAvailableMonth = countryList?.end_ym || "";
  const startMonth = firstAvailableMonth;
  const endMonth = latestAvailableMonth;
  const statisticsStartMonth = startMonth > VISITOR_STATISTICS_START_MONTH ? startMonth : VISITOR_STATISTICS_START_MONTH;
  const queryKey = `${countryCode}:${startMonth}:${endMonth}:${retry}`;
  useEffect(() => {
    if (!startMonth || !endMonth) return undefined;
    const controller = new AbortController();
    getMonthlyVisitsByCountry({ start_ym: startMonth, end_ym: endMonth, country_cd: countryCode || undefined }, controller.signal)
      .then(({ data }) => setMonthlyResult({ key: queryKey, rows: data.data }))
      .catch((error) => {
        if (!controller.signal.aborted) {
          setMonthlyFailure({ key: queryKey, message: error.response?.data?.detail || "월별 방문객 데이터를 불러오지 못했습니다." });
        }
      });
    return () => controller.abort();
  }, [countryCode, endMonth, startMonth, queryKey]);

  const countryData = availablePeriod.find((country) => country.country_cd === countryCode);
  const rows = monthlyResult?.key === queryKey ? monthlyResult.rows : [];
  const monthlyValues = getMonthlyVisitorStats(rows);
  const overallAverage = average(monthlyValues.map(({ value }) => value).filter(Number.isFinite));
  const error = countryFailure || (monthlyFailure?.key === queryKey ? monthlyFailure.message : "") ||
    (endMonth && endMonth < VISITOR_STATISTICS_START_MONTH ? "2023년 이후 방문객 자료가 없습니다." : "");
  const loading = !error && (!countryList || (startMonth && endMonth && monthlyResult?.key !== queryKey && monthlyFailure?.key !== queryKey));

  return (
    <aside className="calendar-visitors" aria-labelledby="calendar-visitors-title" aria-busy={loading}>
      <header className="calendar-visitors__header">
        <div>
          <h2 id="calendar-visitors-title">성수기·비수기 달력</h2>
          <small className="calendar-visitors__subtitle">코로나 기간을 제외한 2023년 이후 매년 동월 평균 및 편차를 나타낸 값입니다.<br />성수기 기준: 동월 평균 방문객 수가 12개월 평균 이상이면 성수기, 미만이면 비수기</small>
        </div>
      </header>
      <div className="calendar-visitors__overview">
        <div className="calendar-visitors__filters">
          <label>국가
            <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)} disabled={!availablePeriod.length}>
              <option value="">전체</option>
              {availablePeriod.map((country) => <option key={country.country_cd} value={country.country_cd}>{country.country_nm}</option>)}
            </select>
          </label>
        </div>
        {!loading && !error && (
          <div className="calendar-visitors__summary">
            <span>{countryCode ? countryData?.country_nm || "선택 국가" : "전체"} · {statisticsStartMonth.slice(0, 4)}~{endMonth.slice(0, 4)}년</span>
            <strong>12개월 평균 {formatVisitors(overallAverage)}</strong>
          </div>
        )}
      </div>
      {loading ? <div className="calendar-visitors__state"><LoadingSpinner label="방문객 데이터를 불러오는 중입니다." /></div> : error ? (
        <div className="calendar-visitors__state" role="alert"><p>{error}</p><button type="button" onClick={() => { setCountryFailure(""); setMonthlyFailure(null); setRetry((value) => value + 1); }}>다시 불러오기</button></div>
      ) : (
        <>
          <div className="visitor-month-grid">
            {monthlyValues.map(({ month, value, standardDeviation: spread, yearOverYearChange, deviationPercent }) => {
              const trend = !Number.isFinite(yearOverYearChange)
                ? "missing"
                : yearOverYearChange > 0 ? "up" : yearOverYearChange < 0 ? "down" : "equal";
              const percentTone = !Number.isFinite(deviationPercent) ? "neutral"
                : deviationPercent > 0 ? "up" : deviationPercent < 0 ? "down" : "neutral";
              return (
                <div className={`visitor-month visitor-month--${trend}`} key={month}>
                  <div className="visitor-month__heading">
                    <span className="visitor-month__label">{monthLabel(month)}</span>
                    <span className={`visitor-month__season visitor-month__season--${getSeason(value, monthlyValues) === "성수기" ? "peak" : getSeason(value, monthlyValues) === "비수기" ? "off-peak" : "unknown"}`}>{getSeason(value, monthlyValues)}</span>
                  </div>
                  <div className="visitor-month__value">
                    <span className="visitor-month__trend" aria-label={trend}>
                      {trend === "up" || trend === "down" ? (
                        <img className={`visitor-month__arrow visitor-month__arrow--${trend}`} src={trend === "up" ? trendArrowUp : trendArrowDown} alt="" />
                      ) : trend === "equal" ? "−" : "—"}
                    </span>
                    <span className="visitor-month__average">
                      <strong>{formatVisitors(value)}</strong>
                      <span className="visitor-month__details">
                        <span className="visitor-month__deviation">
                          <span>표준편차</span>
                          <span>{formatVisitors(spread)}</span>
                        </span>
                        <small className="visitor-month__percent">전년 대비 <span className={`visitor-month__percent-value visitor-month__percent-value--${percentTone}`}>{Number.isFinite(deviationPercent) ? `${deviationPercent > 0 ? "+" : ""}${deviationPercent.toFixed(1)}%` : "—"}</span></small>
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </aside>
  );
}
