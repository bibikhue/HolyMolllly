import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import LoadingSpinner from "../../components/LoadingSpinner";
import { createMonthlyReport, downloadMonthlyReportDocx, getMonthlyReportOptions } from "../../apis/reports";
import "./MonthlyPolicyReport.css";

const purposes = [
  ["basic", "기본 정기 해석"],
  ["infrastructure", "관광 인프라 확충 검토"],
  ["dispersion", "관광객 분산 검토"],
];

function monthsBetween(start, end) {
  if (!start || !end || start > end) return [];
  const months = [];
  let [year, month] = start.split("-").map(Number);
  while (`${year}-${String(month).padStart(2, "0")}` <= end) {
    months.push(`${year}-${String(month).padStart(2, "0")}`);
    month += 1;
    if (month === 13) { year += 1; month = 1; }
  }
  return months.reverse();
}

function getYearMonths(months, years, year) {
  const current = months.filter((value) => value.startsWith(`${year}-`)).sort();
  const previousYear = String(Number(year) - 1);
  if (!years.includes(previousYear)) return current;
  const matched = current.filter((value) => months.includes(`${previousYear}-${value.slice(5, 7)}`));
  return matched.length ? matched : current;
}

function formatMonth(value, language) {
  if (!value) return "-";
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(language, { year: "numeric", month: "long" }).format(new Date(year, month - 1, 1));
}

function formatNumber(value) { return value == null ? "자료 없음" : Math.round(value).toLocaleString("ko-KR"); }
function formatVisitors(value) { return value == null ? "자료 없음" : `${formatNumber(value)}명`; }
function formatSpending(value) { return value == null ? "자료 없음" : `${(value / 100000).toLocaleString("ko-KR", { maximumFractionDigits: 1 })}억원`; }
function Change({ value, formatter }) {
  if (value?.amount == null) return <span className="monthly-report__muted">비교 자료 없음</span>;
  const sign = value.amount > 0 ? "+" : value.amount < 0 ? "−" : "";
  const rate = value.percent == null ? "변화율 산출 불가" : `${value.percent > 0 ? "+" : ""}${value.percent.toFixed(1)}%`;
  return <span className={`monthly-report__change monthly-report__change--${value.amount > 0 ? "up" : value.amount < 0 ? "down" : "flat"}`}><strong>{sign}{formatter(Math.abs(value.amount))}</strong><small>{rate}</small></span>;
}

function BasicOverview({ districts }) {
  const { t } = useTranslation();
  const visitorRows = districts.filter((district) => district.visitors != null);
  const spendingRows = districts.filter((district) => district.spending != null);
  const totalVisitors = visitorRows.length ? visitorRows.reduce((total, district) => total + district.visitors, 0) : null;
  const totalSpending = spendingRows.length ? spendingRows.reduce((total, district) => total + district.spending, 0) : null;
  const leadingVisitor = [...visitorRows].sort((a, b) => b.visitors - a.visitors)[0];
  const leadingSpending = [...spendingRows].sort((a, b) => b.spending - a.spending)[0];
  return <section className="monthly-report__section monthly-report__overview">
    <div className="monthly-report__section-heading"><div><p className="monthly-report__eyebrow">{t("전체 흐름")}</p><h2>{t("방문·소비 한눈에 보기")}</h2></div></div>
    <div className="monthly-report__overview-grid">
      <article><span>{t("전체 방문객")}</span><strong>{formatVisitors(totalVisitors)}</strong></article>
      <article><span>{t("전체 소비")}</span><strong>{formatSpending(totalSpending)}</strong></article>
      <article><span>{t("방문객 최다 구·군")}</span><strong>{leadingVisitor ? t(leadingVisitor.name) : t("자료 없음")}</strong><small>{leadingVisitor ? formatVisitors(leadingVisitor.visitors) : ""}</small></article>
      <article><span>{t("소비액 최다 구·군")}</span><strong>{leadingSpending ? t(leadingSpending.name) : t("자료 없음")}</strong><small>{leadingSpending ? formatSpending(leadingSpending.spending) : ""}</small></article>
    </div>
  </section>;
}

function ChangeBars({ districts, field, title }) {
  const { t } = useTranslation();
  const formatAmount = field.includes("visitor") ? formatVisitors : formatSpending;
  const rows = districts
    .filter((district) => Number.isFinite(district[field]?.percent))
    .sort((a, b) => Math.abs(b[field].percent) - Math.abs(a[field].percent))
    .slice(0, 8);
  const max = Math.max(1, ...rows.map((district) => Math.abs(district[field].percent)));
  return <article className="monthly-report__change-chart"><h3>{title}</h3>{rows.length ? <div className="monthly-report__change-bars">{rows.map((district) => {
    const value = district[field].percent;
    const width = `${Math.max(2, Math.abs(value) / max * 48)}%`;
    const amount = district[field].amount;
    const sign = amount > 0 ? "+" : amount < 0 ? "−" : "";
    return <div className="monthly-report__change-bar-row" key={district.sgg_cd}><span>{t(district.name)}</span><div className="monthly-report__change-bar-track"><i className={value >= 0 ? "is-positive" : "is-negative"} style={{ left: value < 0 ? `calc(50% - ${width})` : "50%", width }}/></div><div className={`monthly-report__change-bar-value ${value >= 0 ? "is-positive" : "is-negative"}`}><strong>{`${value > 0 ? "+" : ""}${value.toFixed(1)}%`}</strong><small>{`${sign}${formatAmount(Math.abs(amount))}`}</small></div></div>;
  })}</div> : <div className="monthly-report__chart-empty">{t("비교 자료 없음")}</div>}</article>;
}

function DistrictChangeCharts({ districts, periodType }) {
  const { t } = useTranslation();
  const baseline = periodType === "annual" ? t("전년 동기") : t("전월");
  return <section className="monthly-report__section monthly-report__changes"><div className="monthly-report__section-heading"><div><h2>{t("구·군별 변화율")}</h2></div></div><div className="monthly-report__change-chart-grid">
    <ChangeBars districts={districts} field="visitor_change" title={<>{t("방문객")} · {baseline}</>} />
    {periodType !== "annual" && <ChangeBars districts={districts} field="visitor_year_change" title={<>{t("방문객")} · {t("전년 동월")}</>} />}
    <ChangeBars districts={districts} field="spending_change" title={<>{t("총 소비")} · {baseline}</>} />
    {periodType !== "annual" && <ChangeBars districts={districts} field="spending_year_change" title={<>{t("총 소비")} · {t("전년 동월")}</>} />}
  </div></section>;
}

function TrendTable({ districts, periodType, periodLabel, month }) {
  const { t, i18n } = useTranslation();
  const annual = periodType === "annual";
  return <section className="monthly-report__section">
    <div className="monthly-report__section-heading"><div><p className="monthly-report__eyebrow">{t("기간별 흐름")}</p><h2>{t("구·군별 방문·소비 변화")}</h2></div></div>
    <div className="monthly-report__table-scroll" tabIndex={0} role="region" aria-label={t("구·군별 변화 표")}>
      <table className="monthly-report__trend-table"><thead><tr>
        <th scope="col">{t("구·군")}</th><th scope="col">{t("방문객", { defaultValue: "방문객" })}<small>{annual ? periodLabel : formatMonth(month, i18n.resolvedLanguage)}</small></th>{annual ? <th scope="col">{t("전년 동기 대비 방문")}</th> : <><th scope="col">{t("전월 대비 방문")}</th><th scope="col">{t("전년 동월 대비 방문")}</th></>}<th scope="col">{t("구·군 총 소비")}<small>{annual ? periodLabel : formatMonth(month, i18n.resolvedLanguage)}</small></th>{annual ? <th scope="col">{t("전년 동기 대비 소비")}</th> : <><th scope="col">{t("전월 대비 소비")}</th><th scope="col">{t("전년 동월 대비 소비")}</th></>}
      </tr></thead><tbody>{districts.map((district) => <tr key={district.sgg_cd}>
        <th scope="row">{t(district.name)}</th><td>{formatVisitors(district.visitors)}</td>{annual ? <td><Change value={district.visitor_change} formatter={formatVisitors} /></td> : <><td><Change value={district.visitor_change} formatter={formatVisitors} /></td><td><Change value={district.visitor_year_change} formatter={formatVisitors} /></td></>}<td>{formatSpending(district.spending)}</td>{annual ? <td><Change value={district.spending_change} formatter={formatSpending} /></td> : <><td><Change value={district.spending_change} formatter={formatSpending} /></td><td><Change value={district.spending_year_change} formatter={formatSpending} /></td></>}
      </tr>)}</tbody></table>
    </div>
  </section>;
}

function InfrastructureVisual({ districts, candidates }) {
  const { t } = useTranslation();
  const points = districts.filter((item) => item.visitors != null && item.spending != null);
  if (!points.length) return <div className="monthly-report__empty">{t("산점도에 표시할 방문·소비 자료가 없습니다.")}</div>;
  const visitors = points.map((item) => item.visitors);
  const spending = points.map((item) => item.spending);
  const minX = Math.min(...visitors), maxX = Math.max(...visitors), minY = Math.min(...spending), maxY = Math.max(...spending);
  const x = (value) => 48 + ((value - minX) / (maxX - minX || 1)) * 600;
  const y = (value) => 235 - ((value - minY) / (maxY - minY || 1)) * 190;
  const highlighted = new Set(candidates.candidates.map((item) => item.district.sgg_cd));
  const medianX = [...visitors].sort((a, b) => a - b)[Math.floor(visitors.length / 2)];
  const medianY = [...spending].sort((a, b) => a - b)[Math.floor(spending.length / 2)];
  return <section className="monthly-report__visual" aria-label={t("방문 규모와 구·군 총 소비 비교 산점도")}>
    <h3 className="monthly-report__visual-title">{t("방문 규모와 구·군 총 소비")}</h3>
    <svg className="monthly-report__scatter" viewBox="0 0 680 280" role="img" aria-label={t("방문객과 구·군 총 소비 산점도")}>
      <line x1="48" y1="235" x2="648" y2="235"/><line x1="48" y1="45" x2="48" y2="235"/>
      <line className="monthly-report__median" x1={x(medianX)} y1="45" x2={x(medianX)} y2="235"/><line className="monthly-report__median" x1="48" y1={y(medianY)} x2="648" y2={y(medianY)}/>
      {points.map((item) => <g key={item.sgg_cd}><circle className={highlighted.has(item.sgg_cd) ? "is-candidate" : ""} cx={x(item.visitors)} cy={y(item.spending)} r={highlighted.has(item.sgg_cd) ? 7 : 4}/>{highlighted.has(item.sgg_cd) && <text x={x(item.visitors) + 9} y={y(item.spending) - 7}>{t(item.name)}</text>}</g>)}
      <text x="48" y="265">{t("방문객 적음")}</text><text x="573" y="265">{t("방문객 많음")}</text><text transform="translate(15 205) rotate(-90)">{t("총 소비 낮음")}</text><text transform="translate(15 112) rotate(-90)">{t("총 소비 높음")}</text>
    </svg>
  </section>;
}

function DispersionVisual({ candidates }) {
  const { t } = useTranslation();
  const rows = candidates.candidates || [];
  if (!rows.length) return null;
  const maxVisitors = Math.max(...rows.flatMap((item) => [item.source.visitors || 0, item.district.visitors || 0]), 1);
  const maxSpending = Math.max(...rows.flatMap((item) => [item.source.spending || 0, item.district.spending || 0]), 1);
  return <section className="monthly-report__visual monthly-report__dispersion-visual"><h3 className="monthly-report__visual-title">{t("분산 검토 이유")}</h3>
    {rows.map((item) => <article className="monthly-report__neighbor-compare" key={`${item.source.sgg_cd}-${item.district.sgg_cd}`}><h3>{t(item.source.name)} <span>→</span> {t(item.district.name)}</h3><div className="monthly-report__compare-metric"><span>{t("방문객")}</span><div><i style={{ width: `${(item.source.visitors / maxVisitors) * 100}%` }}/><b>{t(item.source.name)} · {formatVisitors(item.source.visitors)}</b></div><div className="is-neighbor"><i style={{ width: `${(item.district.visitors / maxVisitors) * 100}%` }}/><b>{t(item.district.name)} · {formatVisitors(item.district.visitors)}</b></div></div><div className="monthly-report__compare-metric"><span>{t("총 소비")}</span><div><i style={{ width: `${(item.source.spending / maxSpending) * 100}%` }}/><b>{t(item.source.name)} · {formatSpending(item.source.spending)}</b></div><div className="is-neighbor"><i style={{ width: `${(item.district.spending / maxSpending) * 100}%` }}/><b>{t(item.district.name)} · {formatSpending(item.district.spending)}</b></div></div></article>)}
  </section>;
}

function InfrastructureCandidates({ candidates, districts }) {
  const { t } = useTranslation();
  return <section className="monthly-report__section">
    <div className="monthly-report__section-heading"><div><p className="monthly-report__eyebrow">{t("분석 결과")}</p><h2>{t("확충 우선 검토 후보")}</h2></div></div>
    <InfrastructureVisual districts={districts} candidates={candidates} />
    {candidates.candidates.length ? <div className="monthly-report__candidate-list">{candidates.candidates.map(({ district, visitor_rank, spending_rank }) => <article className="monthly-report__candidate" key={district.sgg_cd}>
      <div className="monthly-report__candidate-title"><span className="monthly-report__rank">{visitor_rank}</span><div><h3>{t(district.name)}</h3></div></div>
      <dl><div><dt>{t("방문객")}</dt><dd>{formatVisitors(district.visitors)}</dd></div><div><dt>{t("방문 순위")}</dt><dd>{visitor_rank}{t("위")}</dd></div><div><dt>{t("구·군 총 소비")}</dt><dd>{formatSpending(district.spending)}</dd></div><div><dt>{t("총 소비 순위")}</dt><dd>{spending_rank ? `${spending_rank}${t("위")}` : t("자료 없음")}</dd></div></dl>
    </article>)}</div> : <div className="monthly-report__empty"><strong>{t("선정된 후보 없음")}</strong></div>}
  </section>;
}

function DispersionCandidates({ candidates }) {
  const { t } = useTranslation();
  return <section className="monthly-report__section">
    <div className="monthly-report__section-heading"><div><p className="monthly-report__eyebrow">{t("분석 결과")}</p><h2>{t("집중 지역과 인접 구·군")}</h2></div></div>
    <div className="monthly-report__concentration">{candidates.high_concentration_districts?.length ? candidates.high_concentration_districts.map((district) => <span key={district.sgg_cd}>{t(district.name)}<small>{t("방문")}: {formatVisitors(district.visitors)} · {t("소비")}: {formatSpending(district.spending)}</small></span>) : <span>{t("집중 지역 없음")}</span>}</div>
    <DispersionVisual candidates={candidates} />
    {candidates.candidates.length ? <div className="monthly-report__table-scroll"><table className="monthly-report__neighbor-table"><thead><tr><th>{t("집중 지역")}</th><th>{t("맞닿은 구·군")}</th><th>{t("방문객")}</th><th>{t("소비")}</th><th>{t("집중 지역과 차이")}</th></tr></thead><tbody>{candidates.candidates.map((candidate, index) => <tr key={`${candidate.source.sgg_cd}-${candidate.district.sgg_cd}-${index}`}><th scope="row">{t(candidate.source.name)}<small>방문 {candidate.source_visitor_rank}{t("위")}, 소비 {candidate.source_spending_rank}{t("위")}</small></th><td>{t(candidate.district.name)}<small>{t("방문 순위")} {candidate.visitor_rank}{t("위")} · {t("소비 순위")} {candidate.spending_rank}{t("위")}</small></td><td>{formatVisitors(candidate.district.visitors)}</td><td>{formatSpending(candidate.district.spending)}</td><td><span>{t("방문")}: {formatVisitors(candidate.visitor_difference)}</span><span>{t("소비")}: {formatSpending(candidate.spending_difference)}</span></td></tr>)}</tbody></table></div> : <div className="monthly-report__empty"><strong>{t("비교 가능한 인접 후보가 없습니다.")}</strong></div>}
  </section>;
}

export default function MonthlyPolicyReport() {
  const { t, i18n } = useTranslation();
  const [period, setPeriod] = useState(null);
  const [periodType, setPeriodType] = useState("monthly");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [endMonth, setEndMonth] = useState("");
  const [purpose, setPurpose] = useState("basic");
  const [report, setReport] = useState(null);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [busy, setBusy] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const months = useMemo(() => period?.months || monthsBetween(period?.start_ym, period?.end_ym), [period]);
  const years = useMemo(() => period?.years || [...new Set(months.map((value) => value.slice(0, 4)))].reverse(), [period, months]);
  const yearMonths = useMemo(() => getYearMonths(months, years, year), [months, year, years]);
  const monthLabel = (value) => formatMonth(value, i18n.resolvedLanguage);

  useEffect(() => {
    const controller = new AbortController();
    getMonthlyReportOptions(controller.signal).then(({ data }) => { setPeriod(data); setMonth(data.default_ym); setYear(data.default_ym.slice(0, 4)); setEndMonth(data.default_ym.slice(5, 7)); setError(""); })
      .catch((failure) => { if (!controller.signal.aborted) setError(failure.response?.data?.message || t("리포트 조회 기간을 불러오지 못했습니다.")); })
      .finally(() => { if (!controller.signal.aborted) setLoadingOptions(false); });
    return () => controller.abort();
  }, [t]);

  const generate = async (event) => {
    event.preventDefault();
    if (busy || (periodType === "monthly" ? !month : !year || !endMonth)) return;
    setBusy(true); setError(""); setReport(null);
    try { const { data } = await createMonthlyReport(periodType === "monthly" ? { period_type: periodType, month, purpose } : { period_type: periodType, year, end_month: endMonth, purpose }); setReport(data); }
    catch (failure) { setError(failure.response?.data?.message || t("리포트를 생성하지 못했습니다. 다시 시도해 주세요.")); }
    finally { setBusy(false); }
  };

  const downloadDocx = async () => {
    if (!report || downloading) return;
    setDownloading(true);
    try {
      const { data } = await downloadMonthlyReportDocx(report);
      const url = URL.createObjectURL(data);
      const link = document.createElement("a");
      link.href = url;
      link.download = `busan-tourism-report-${report.month}.docx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError(t("DOCX 파일을 저장하지 못했습니다. 다시 시도해 주세요."));
    } finally {
      setDownloading(false);
    }
  };

  return <article className="monthly-report">
    <header className="monthly-report__header"><div><p className="monthly-report__eyebrow">{t("관광 정책 지원")}</p><h1>{t("관광 분석 리포트")}</h1></div>{report && <div className="monthly-report__exports"><button className="monthly-report__docx" type="button" onClick={downloadDocx} disabled={downloading}>{downloading ? t("DOCX 저장 중…") : t("DOCX 저장")}</button><button className="monthly-report__print" type="button" onClick={() => window.print()}>{t("인쇄 / PDF 저장")}</button></div>}</header>
    <form className="monthly-report__filters" onSubmit={generate}>
      <div className={`monthly-report__period-filters${periodType === "annual" ? " monthly-report__period-filters--annual" : ""}`}>
        <label><span>{t("기준 선택")}</span><select value={periodType} onChange={(event) => { const nextType = event.target.value; if (nextType === "annual" && month) { const selectedYear = month.slice(0, 4); const available = getYearMonths(months, years, selectedYear); setYear(selectedYear); setEndMonth(available.includes(month) ? month.slice(5, 7) : available.at(-1)?.slice(5, 7) || ""); } if (nextType === "monthly" && year && endMonth && months.includes(`${year}-${endMonth}`)) setMonth(`${year}-${endMonth}`); setPeriodType(nextType); setReport(null); }} disabled={busy}><option value="monthly">{t("월 선택")}</option><option value="annual">{t("연도와 월 선택")}</option></select></label>
        {periodType === "monthly" ? <label><span>{t("기준 월")}</span><select value={month} onChange={(event) => { setMonth(event.target.value); setReport(null); }} disabled={loadingOptions || busy} required>{months.map((item) => <option key={item} value={item}>{monthLabel(item)}</option>)}</select></label> : <>
          <label><span>{t("기준 연도")}</span><select value={year} onChange={(event) => { const nextYear = event.target.value; const available = getYearMonths(months, years, nextYear); setYear(nextYear); setEndMonth(available.at(-1)?.slice(5, 7) || ""); setReport(null); }} disabled={loadingOptions || busy} required>{years.map((item) => <option key={item} value={item}>{item}{t("년")}</option>)}</select></label>
          <label><span>{t("종료 월")}</span><select value={endMonth} onChange={(event) => { setEndMonth(event.target.value); setReport(null); }} disabled={loadingOptions || busy} required>{yearMonths.map((item) => <option key={item} value={item.slice(5, 7)}>{Number(item.slice(5, 7))}{t("월")}</option>)}</select></label>
        </>}
      </div>
      <div className="monthly-report__purpose-row">
        <label className="monthly-report__purpose-filter"><span>{t("분석 목적")}</span><select value={purpose} onChange={(event) => { setPurpose(event.target.value); setReport(null); }} disabled={busy}>{purposes.map(([key, title]) => <option key={key} value={key}>{t(title)}</option>)}</select></label>
        <button type="submit" disabled={loadingOptions || busy || (periodType === "monthly" ? !month : !year || !endMonth)}>{busy ? t("분석 리포트 작성 중…") : t("리포트 생성")}</button>
      </div>
    </form>
    {error && <div className="monthly-report__error" role="alert">{t(error)}</div>}
    {loadingOptions && <div className="monthly-report__state"><LoadingSpinner label={t("자료 기간을 확인하는 중입니다.")} /></div>}
    {busy && <div className="monthly-report__state" role="status"><LoadingSpinner label={t("방문·소비 자료를 비교하고 해석을 작성하는 중입니다.")} /></div>}
    {report && <>
      <div className="monthly-report__meta"><span>{t("분석 목적")}</span><strong>{t(report.purpose_label)}</strong><span>{t("선택 기간")}</span><strong>{report.period_label}</strong><span>{t("비교 기간")}</span><strong>{report.period_type === "annual" ? report.previous_period_label : `${monthLabel(report.previous_month)} · ${monthLabel(report.year_ago_month)}`}</strong></div>
      <section className="monthly-report__narrative"><div className="monthly-report__section-heading"><div><h2>{t("분석 요약")}</h2></div></div>
        {report.analysis ? <div className="monthly-report__analysis-copy"><p className="monthly-report__analysis-lead">{report.analysis.summary}</p></div> : <div className="monthly-report__ai-unavailable" role="status"><strong>{t("AI 해석을 사용할 수 없습니다.")}</strong><p>{t(report.analysis_error || "수치와 구·군별 후보는 아래에서 확인할 수 있습니다.")}</p></div>}
      </section>
      <DistrictChangeCharts districts={report.districts} periodType={report.period_type} />
      {report.purpose === "infrastructure" ? <InfrastructureCandidates candidates={report.candidates} districts={report.districts} /> : report.purpose === "dispersion" ? <DispersionCandidates candidates={report.candidates} /> : <BasicOverview districts={report.districts} />}
      <TrendTable districts={report.districts} periodType={report.period_type} periodLabel={report.period_label} month={report.month} />
    </>}
  </article>;
}
