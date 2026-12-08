import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import LoadingSpinner from "../../components/LoadingSpinner";
import { createMonthlyReport, downloadMonthlyReportDocx, getMonthlyReportOptions } from "../../apis/reports";
import "./MonthlyPolicyReport.css";

const purposes = [
  ["basic", "정기 해석"],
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

function formatMonth(value, language) {
  if (!value) return "-";
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(language, { year: "numeric", month: "long" }).format(new Date(year, month - 1, 1));
}

function formatNumber(value) { return value == null ? "자료 없음" : Math.round(value).toLocaleString("ko-KR"); }
function formatVisitors(value) { return value == null ? "자료 없음" : `${formatNumber(value)}명`; }
function formatSpending(value) { return value == null ? "자료 없음" : `${(value / 100000).toLocaleString("ko-KR", { maximumFractionDigits: 1 })}억원`; }
function signedChange(value) { return `${value > 0 ? "+" : ""}${Number(value).toFixed(1)}%`; }
function topicParticle(value) {
  const code = value?.charCodeAt(value.length - 1) || 0;
  return code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 === 0 ? "는" : "은";
}

function PlainTextReport({ report }) {
  return <section className="monthly-report__text-report">
    <header><h2>{report.purpose_label}</h2><p>{report.period_label}</p></header>
    <DetailedReportText report={report}/>
  </section>;
}

function ConcentrationDonuts({ visitorShare, spendingShare, visitorRows, spendingRows }) {
  const { t } = useTranslation();
  const donuts = [
    { title: "방문객 상위 3개 구·군", share: visitorShare, rows: visitorRows, color: "#34758c" },
    { title: "소비 상위 3개 구·군", share: spendingShare, rows: spendingRows, color: "#398778" },
  ];
  return <div className="monthly-report__concentration-donuts">
    {donuts.map(({ title, share, rows, color }) => <div className="monthly-report__donut-item" key={title}>
      <div className="monthly-report__donut" style={{ "--donut-color": color, "--donut-share": `${share ?? 0}%` }}>
        <span>{share == null ? "자료 없음" : `${share.toFixed(1)}%`}</span>
      </div>
      <strong>{title}</strong>
      <ol>{rows.map((row, index) => <li key={row.sgg_cd}><span>{index + 1}. {t(row.name)}</span><b>{row.share == null ? "자료 없음" : `${row.share.toFixed(1)}%`}</b></li>)}</ol>
    </div>)}
  </div>;
}

function ChangeComparisonCharts({ districts, baseline }) {
  const { t } = useTranslation();
  const metrics = [
    { key: "visitor_change", title: "방문객", formatter: formatVisitors },
    { key: "spending_change", title: "총 소비", formatter: formatSpending },
  ];
  return <div className="monthly-report__change-charts" aria-label={`${baseline} 구·군별 변화`}>
    {metrics.map(({ key, title, formatter }) => {
      const rows = districts.filter((row) => Number.isFinite(row[key]?.percent)).sort((a, b) => b[key].percent - a[key].percent);
      const max = Math.max(1, ...rows.map((row) => Math.abs(row[key].percent)));
      return <section className="monthly-report__change-chart" key={key}>
        <h4>{title} · {baseline}</h4>
        {rows.length ? <div className="monthly-report__change-chart-rows">{rows.map((row) => {
          const change = row[key];
          const width = Math.abs(change.percent) / max * 46;
          return <div className="monthly-report__change-chart-row" key={row.sgg_cd}>
            <strong>{t(row.name)}</strong>
            <div className="monthly-report__change-chart-track"><i className={change.percent >= 0 ? "is-positive" : "is-negative"} style={{ left: change.percent < 0 ? `calc(50% - ${width}%)` : "50%", width: `${width}%` }}/></div>
            <span className={change.percent > 0 ? "is-positive" : change.percent < 0 ? "is-negative" : ""}>{signedChange(change.percent)}<small>{change.amount == null ? "자료 없음" : `${change.amount > 0 ? "+" : change.amount < 0 ? "−" : ""}${formatter(Math.abs(change.amount))}`}</small></span>
          </div>;
        })}</div> : <p>비교 자료 없음</p>}
      </section>;
    })}
  </div>;
}

function DivergentChangeBars({ districts }) {
  const { t } = useTranslation();
  if (!districts.length) return null;
  const max = Math.max(1, ...districts.flatMap((row) => [Math.abs(row.visitor_change.percent), Math.abs(row.spending_change.percent)]));
  return <div className="monthly-report__anomaly-chart">
    <div className="monthly-report__anomaly-legend"><span className="is-visitors">방문객</span><span className="is-spending">총 소비</span></div>
    <div className="monthly-report__anomaly-groups">{districts.map((row) => {
      const visitor = row.visitor_change.percent;
      const spending = row.spending_change.percent;
      const visitorHeight = Math.abs(visitor) / max * 44;
      const spendingHeight = Math.abs(spending) / max * 44;
      return <article className="monthly-report__anomaly-group" key={row.sgg_cd}>
        <strong>{t(row.name)}</strong>
        <div className="monthly-report__anomaly-plot" aria-label={`${t(row.name)} 방문객 ${signedChange(visitor)}, 총 소비 ${signedChange(spending)}`}>
          <i className={`is-visitors ${visitor >= 0 ? "is-positive" : "is-negative"}`} style={{ height: `${visitorHeight}%`, top: visitor >= 0 ? `${50 - visitorHeight}%` : "50%" }}/>
          <i className={`is-spending ${spending >= 0 ? "is-positive" : "is-negative"}`} style={{ height: `${spendingHeight}%`, top: spending >= 0 ? `${50 - spendingHeight}%` : "50%" }}/>
        </div>
        <div className="monthly-report__anomaly-values"><span className={visitor >= 0 ? "is-positive" : "is-negative"}>{signedChange(visitor)}</span><span className={spending >= 0 ? "is-positive" : "is-negative"}>{signedChange(spending)}</span></div>
      </article>;
    })}</div>
  </div>;
}

function TransitAccessComparison({ districts }) {
  const { t } = useTranslation();
  const rows = districts.filter((district) => district.transit_access?.attraction_count > 0);
  if (!rows.length) return null;
  const metrics = [
    { key: "bus_stop_share", countKey: "bus_stop_within_500m", title: "버스 정류장 500m 이내" },
    { key: "subway_station_share", countKey: "subway_station_within_1km", title: "도시철도역 1km 이내" },
  ];
  return <section className="monthly-report__transit-access">
    <h4>부산명소 주변 대중교통 접근</h4>
    <div className="monthly-report__transit-access-grid">{rows.map((district) => {
      const access = district.transit_access;
      return <article className="monthly-report__transit-access-card" key={district.sgg_cd}>
        <strong>{t(district.name)} <span>부산명소 {formatNumber(access.attraction_count)}곳</span></strong>
        {metrics.map(({ key, countKey, title }) => {
          const share = access[key];
          const count = access[countKey];
          return <div className="monthly-report__transit-access-metric" key={key}>
            <div><span>{title}</span><b>{share == null ? "자료 없음" : `${count}/${access.attraction_count}곳 · ${share.toFixed(1)}%`}</b></div>
            <div className="monthly-report__transit-access-track"><i className={key === "bus_stop_share" ? "is-bus" : "is-subway"} style={{ width: `${Math.max(0, Math.min(100, share || 0))}%` }}/></div>
          </div>;
        })}
      </article>;
    })}</div>
    <p>명소와 정류장·역 사이의 직선거리 기준입니다. 출발 지역부터의 실제 소요시간·환승·배차와 명소 운영 여부는 확인하지 않은 검토 후보입니다.</p>
  </section>;
}

function IndustryDeclineChart({ districts, periodType }) {
  const { t } = useTranslation();
  const comparisonLabel = periodType === "annual" ? "전년 동기" : "전년 동월";
  const rows = districts.map((district) => ({
    district,
    declines: (district.industry_spending_changes || []).filter((item) => item.amount < 0).sort((a, b) => a.amount - b.amount).slice(0, 5),
  })).filter(({ declines }) => declines.length);
  if (!rows.length) return null;
  const max = Math.max(1, ...rows.flatMap(({ declines }) => declines.map((item) => Math.abs(item.amount))));
  return <section className="monthly-report__industry-declines">
    <header><h4>{comparisonLabel} 소비 감소 업종</h4><p>방문·소비 변화 방향이 엇갈린 구·군별 감소액 상위 5개 업종</p></header>
    <div className="monthly-report__industry-decline-grid">{rows.map(({ district, declines }) => <article className="monthly-report__industry-decline-card" key={district.sgg_cd}>
      <h5>{t(district.name)}</h5>
      {declines.map((item) => <div className="monthly-report__industry-decline-row" key={item.industry}>
        <div><strong>{item.industry}</strong><span>−{formatSpending(Math.abs(item.amount))}{item.percent == null ? "" : ` · ${signedChange(item.percent)}`}</span></div>
        <div className="monthly-report__industry-decline-track"><i style={{ width: `${Math.max(1, Math.abs(item.amount) / max * 100)}%` }}/></div>
      </div>)}
    </article>)}</div>
  </section>;
}

function InfrastructureComparisonBars({ district, peer }) {
  const { t } = useTranslation();
  const metrics = [
    { field: "visitors", title: "방문객 수 비교", formatter: formatVisitors },
    { field: "spending", title: "총 소비액 비교", formatter: formatSpending },
  ];
  return <div className="monthly-report__infra-bars">
    {metrics.map(({ field, title, formatter }) => {
      const benchmark = peer;
      const difference = benchmark ? Number(district[field] || 0) - Number(benchmark[field] || 0) : null;
      const maximum = Math.max(1, Number(district[field] || 0), Number(benchmark?.[field] || 0));
      const entries = benchmark ? [
        { row: benchmark, label: `${t(benchmark.name)} · 방문객 유사` },
        { row: district, label: `${t(district.name)} · 후보` },
      ] : [{ row: district, label: `${t(district.name)} · 후보` }];
      return <section className="monthly-report__infra-bar-metric" key={field}>
        <h4>{title}</h4>
        {entries.map(({ row, label }) => <div className={`monthly-report__infra-bar-entry${row.sgg_cd === district.sgg_cd ? " is-candidate" : ""}`} key={row.sgg_cd}>
          <div className="monthly-report__infra-bar-label"><span>{label}</span><strong>{formatter(row[field])}</strong></div>
          <div className="monthly-report__infra-bar-track"><i className={row.sgg_cd === district.sgg_cd ? "is-candidate" : ""} style={{ width: `${Math.max(row[field] ? 1 : 0, Number(row[field] || 0) / maximum * 100)}%` }}/></div>
        </div>)}
        {benchmark && <p className="monthly-report__infra-peer-note">후보 기준 차이 <strong>{difference > 0 ? "+" : difference < 0 ? "−" : ""}{formatter(Math.abs(difference))}</strong><span>({difference > 0 ? "후보가 많음" : difference < 0 ? "후보가 적음" : "동일"})</span></p>}
      </section>;
    })}
  </div>;
}

function closestVisitorPeer(district, districts) {
  return districts.filter((row) => row.sgg_cd !== district.sgg_cd && row.visitors != null && row.spending != null)
    .sort((a, b) => Math.abs(Number(a.visitors) - Number(district.visitors)) - Math.abs(Number(b.visitors) - Number(district.visitors)))[0] || null;
}

function InfrastructureIndustrySpending({ district, peer }) {
  const { t } = useTranslation();
  const colors = ["#3c718b", "#5b9b8e", "#e1a455", "#8e7ab8", "#d47965", "#9aa9b4"];
  const makeDonut = (row) => {
    const all = row?.industry_spending || [];
    const top = all.slice(0, 5);
    const rest = all.slice(5).reduce((sum, item) => sum + Number(item.spending || 0), 0);
    const items = rest > 0 ? [...top, { industry: "기타 업종", spending: rest }] : top;
    const total = items.reduce((sum, item) => sum + Number(item.spending || 0), 0);
    let cursor = 0;
    const segments = items.map((item, index) => {
      const start = cursor;
      cursor += total ? Number(item.spending || 0) / total * 100 : 0;
      return { ...item, color: colors[index % colors.length], share: total ? Number(item.spending || 0) / total * 100 : 0, start, end: cursor };
    });
    return { items: segments, total, gradient: segments.map((item) => `${item.color} ${item.start}% ${item.end}%`).join(", ") };
  };
  const rows = [district, peer].filter(Boolean).map((row) => ({ row, ...makeDonut(row) }));
  if (!rows.some(({ items }) => items.length)) return null;
  return <section className="monthly-report__infra-industry-spending">
    <header><h4>비교 대상 구·군의 업종별 소비 구성</h4><span>소비액 상위 5개 업종과 기타</span></header>
    <div className="monthly-report__industry-donut-grid">{rows.map(({ row, items, total, gradient }) => <article className="monthly-report__industry-donut-card" key={row.sgg_cd}>
      <h5>{t(row.name)} · {row.sgg_cd === district.sgg_cd ? "후보" : "비교 구·군"}</h5>
      {items.length ? <><div className="monthly-report__industry-donut" style={{ "--industry-gradient": gradient }}><span>{formatSpending(total)}</span></div><ul>{items.map((item) => <li key={item.industry}><i style={{ "--industry-color": item.color }}/><span>{item.industry}</span><b>{formatSpending(item.spending)}</b><small>{item.share.toFixed(1)}%</small></li>)}</ul></> : <p>업종별 소비 자료가 없습니다.</p>}
    </article>)}</div>
  </section>;
}

function InfrastructureAssetsComparison({ district, peer }) {
  const metrics = [
    { key: "attractions", label: "부산명소 위치", value: (row) => row.tourist_attraction_count, format: formatNumber },
    { key: "bus", label: "명소 500m 이내 버스정류장", value: (row) => row.transit_access?.nearby_bus_stop_count, format: formatNumber },
    { key: "subway", label: "명소 1km 이내 도시철도역", value: (row) => row.transit_access?.nearby_subway_station_count, format: formatNumber },
  ];
  return <section className="monthly-report__infra-assets">
    <h4>관광지·교통 편의시설 비교</h4>
    <div>{metrics.map((metric) => {
      const candidateValue = metric.value(district);
      const peerValue = peer ? metric.value(peer) : null;
      const maximum = Math.max(1, Number(candidateValue || 0), Number(peerValue || 0));
      return <article key={metric.key}><h5>{metric.label}</h5>
        {[{ row: district, value: candidateValue, isCandidate: true }, ...(peer ? [{ row: peer, value: peerValue, isCandidate: false }] : [])].map(({ row, value, isCandidate }) => <div className="monthly-report__infra-asset-row" key={row.sgg_cd}>
          <div><span>{row.name}{isCandidate ? " · 후보" : " · 비교"}</span><b>{value == null ? "자료 없음" : metric.format(value)}</b></div>
          <i><b className={isCandidate ? "is-candidate" : ""} style={{ width: `${value == null ? 0 : Math.max(1, Number(value) / maximum * 100)}%` }}/></i>
        </div>)}
      </article>;
    })}</div>
  </section>;
}

function IndustryShareComparison({ comparison, districtName }) {
  const { t } = useTranslation();
  const items = comparison?.lower_share_industries || [];
  if (!items.length) return null;
  const maximum = Math.max(1, ...items.flatMap((item) => [item.district_share_pct, item.peer_median_share_pct]));
  return <section className="monthly-report__infra-industry-comparison">
    <header><h4>다른 구·군보다 소비 비중이 낮은 업종</h4><p>{t(districtName)} 내 업종 비중과 나머지 {comparison.peer_count}개 구·군의 중앙값 비교</p></header>
    <div className="monthly-report__infra-industry-list">{items.map((item) => <article className="monthly-report__infra-industry-item" key={item.industry}>
      <strong>{item.industry}</strong>
      <div className="monthly-report__infra-industry-measure"><span>후보</span><div><i className="is-candidate" style={{ width: `${item.district_share_pct / maximum * 100}%` }}/></div><b>{item.district_share_pct.toFixed(1)}%</b></div>
      <div className="monthly-report__infra-industry-measure"><span>타 구·군 중앙값</span><div><i className="is-peers" style={{ width: `${item.peer_median_share_pct / maximum * 100}%` }}/></div><b>{item.peer_median_share_pct.toFixed(1)}%</b></div>
      <small>차이 {item.gap_percentage_points.toFixed(1)}%p</small>
    </article>)}</div>
    <p>{t(districtName)}에서 타 구·군과 비중 차이가 가장 큰 업종은 {items[0].industry}입니다. 후보 비중 {items[0].district_share_pct.toFixed(1)}%, 타 구·군 중앙값 {items[0].peer_median_share_pct.toFixed(1)}%로 {items[0].gap_percentage_points.toFixed(1)}%p 낮습니다. 이는 소비 구성의 차이이며 시설 부족을 직접 입증하지 않습니다.</p>
  </section>;
}

function AttractionShareDonut({ district, total }) {
  const { t } = useTranslation();
  const count = district.tourist_attraction_count;
  const share = count != null && total > 0 ? Number(count) / total * 100 : null;
  return <div className="monthly-report__attraction-visual">
    {share == null ? <p>부산명소 전체 자료를 확인할 수 없습니다.</p> : <>
      <div className="monthly-report__attraction-donut" style={{ "--place-share": `${share}%` }}><span>{share.toFixed(1)}%<small>전체 대비</small></span></div>
      <div className="monthly-report__attraction-counts"><strong><span>{t(district.name)} 부산명소</span><b>{formatNumber(count)}곳</b></strong><span>부산 전체 {formatNumber(total)}곳 중</span><span>그 외 구·군 {formatNumber(total - Number(count))}곳</span></div>
    </>}
  </div>;
}

function DispersionCandidateBars({ candidates, resourceBased = false }) {
  const { t } = useTranslation();
  if (!candidates.length) return null;
  const maxVisitors = Math.max(1, ...candidates.map(({ district }) => Number(district.visitors || 0)));
  const maxSpending = Math.max(1, ...candidates.map(({ district }) => Number(district.spending || 0)));
  const maxAttractions = Math.max(1, ...candidates.map(({ district }) => Number(district.tourist_attraction_count || 0)));
  return <div className="monthly-report__dispersion-bars">
    <div className="monthly-report__dispersion-chart-heading"><h4>{resourceBased ? "목적지의 관광자원과 방문·소비 규모" : "집중 지역에서 인근 목적지로 연결"}</h4><span>막대 길이는 각 지표별 후보 최댓값 기준</span></div>
    <div className="monthly-report__dispersion-bar-groups">{candidates.map(({ district, sources = [] }) => {
      const metrics = [
        ...(resourceBased ? [{ key: "attractions", label: "부산명소", value: Number(district.tourist_attraction_count || 0), max: maxAttractions, formatted: `${formatNumber(district.tourist_attraction_count)}곳 · 명소 수 ${district.tourist_attraction_rank}위` }] : []),
        { key: "visitors", label: "방문객", value: Number(district.visitors || 0), max: maxVisitors, formatted: formatVisitors(district.visitors) },
        { key: "spending", label: "총 소비", value: Number(district.spending || 0), max: maxSpending, formatted: formatSpending(district.spending) },
      ];
      return <div className="monthly-report__dispersion-bar-group" key={district.sgg_cd}>
        <strong><span className="monthly-report__dispersion-source">{sources.map((source) => t(source.name)).join(" · ")} →</span>{t(district.name)}</strong>
        {metrics.map(({ key, label, value, max, formatted }) => <div className={`monthly-report__dispersion-metric is-${key}`} key={key}>
          <div><span>{label}</span><b>{formatted}</b></div>
          <div className="monthly-report__dispersion-track"><i style={{ width: `${value / max * 100}%` }}/></div>
        </div>)}
      </div>;
    })}</div>
  </div>;
}

function DetailedReportText({ report }) {
  const { t } = useTranslation();
  const districts = report.districts || [];
  const candidates = report.candidates?.candidates || [];
  const isAnnual = report.period_type === "annual";
  const currentBaseline = isAnnual ? "전년 동기" : "전월";
  const describeChange = (change, formatter) => {
    if (change?.amount == null) return "비교 자료가 없어 증감량을 산출할 수 없습니다";
    const amount = formatter(Math.abs(change.amount));
    const direction = change.amount > 0 ? "증가" : change.amount < 0 ? "감소" : "변화 없음";
    const rate = change.percent == null ? "" : `(${signedChange(change.percent)})`;
    return `${amount} ${direction}${rate}`;
  };

  if (report.purpose === "infrastructure") {
    const attractionTotal = districts.length && districts.every((item) => item.tourist_attraction_count != null)
      ? districts.reduce((sum, item) => sum + Number(item.tourist_attraction_count), 0)
      : null;
    const body = candidates.length ? candidates.flatMap(({ district, visitor_rank, spending_rank, rank_gap }) => {
      const changeText = `${currentBaseline} 방문객은 ${describeChange(district.visitor_change, formatVisitors)}, 총 소비는 ${describeChange(district.spending_change, formatSpending)}입니다.`;
      const seasonalText = !isAnnual ? ` 전년 동월 기준 방문객은 ${describeChange(district.visitor_year_change, formatVisitors)}, 총 소비는 ${describeChange(district.spending_year_change, formatSpending)}입니다.` : "";
      return [
        <div className="monthly-report__infra-evidence-row" key={`${district.sgg_cd}-rank`}>
          <InfrastructureComparisonBars district={district} peer={closestVisitorPeer(district, districts)}/>
          <p>{t(district.name)}은(는) 방문객 {visitor_rank}위로 상위 8위 안에 들지만 총 소비는 {spending_rank}위로 하위 5위 안에 있습니다. 방문 순위와 소비 순위가 {rank_gap ?? spending_rank - visitor_rank}단계 차이 나 비교 구·군보다 방문 규모에 비해 소비 순위가 낮게 나타나 후보로 선정됐습니다. {changeText}{seasonalText}</p>
        </div>,
        ...(district.industry_spending?.length ? [<InfrastructureIndustrySpending district={district} peer={closestVisitorPeer(district, districts)} key={`${district.sgg_cd}-industry-spending`}/>] : []),
        <InfrastructureAssetsComparison district={district} peer={closestVisitorPeer(district, districts)} key={`${district.sgg_cd}-assets`}/>,
        ...(district.industry_comparison?.lower_share_industries?.length ? [<IndustryShareComparison comparison={district.industry_comparison} districtName={district.name} key={`${district.sgg_cd}-industry-share`}/>] : []),
        <section className="monthly-report__infra-attraction-row" key={`${district.sgg_cd}-attractions`}>
          <h4>{t(district.name)} 관광자원과 방문·소비 현황</h4>
          <AttractionShareDonut district={district} total={attractionTotal}/>
          <div className="monthly-report__infra-attraction-copy">
            <dl className="monthly-report__attraction-metrics">
              <div><dt>방문객</dt><dd>{formatVisitors(district.visitors)}<small>구·군 중 {visitor_rank}위</small></dd></div>
              <div><dt>총 소비</dt><dd>{formatSpending(district.spending)}<small>구·군 중 {spending_rank}위</small></dd></div>
              <div><dt>방문·소비 순위 차이</dt><dd>{rank_gap ?? spending_rank - visitor_rank}<span>단계</span><small>방문 순위 대비 소비 순위</small></dd></div>
            </dl>
            <p>명소 수와 방문·소비 순위만으로 특정 시설 유형의 부족을 단정하지 않습니다. 기존 관광지와 상권을 잇는 소비 촉진 행사나 다국어 이동·상점 안내를 시범 운영하고, 참여 인원과 소비 변화를 확인하는 방안을 검토할 수 있습니다.</p>
          </div>
        </section>,
      ];
    }) : [<p key="no-infrastructure-candidate">이번 기간에는 방문객 순위 8위 이내와 소비 순위 하위 5위 이내를 모두 만족하는 구·군이 없습니다. 따라서 확충 후보를 임의로 지정하지 않았습니다. 방문객 상위권의 총 소비가 상대적으로 낮게 나타나는지를 기간별로 계속 관찰하고, 다음 분석에서 기준 충족 여부가 달라지는지 확인할 수 있습니다.</p>];
    return <div className="monthly-report__longform"><p>방문객 순위 8위 이내이면서 구·군 총 소비 순위 하위 5위 이내인 곳을 확충 검토 후보로 선정했습니다. 방문 규모에 비해 지역 총 소비 순위가 낮게 나타난 구를 찾아, 소비가 지역 안에서 이어지도록 보완할 여지가 있는지 살펴보는 기준입니다.</p>{body}<section className="monthly-report__infra-next-steps"><h4>확충 검토 시 확인할 사항</h4><p>확충 방안을 정하기 전 국적별 세부 업종 소비와 여행 목적, 기존 시설의 종류·위치·이용률·수용 여력, 대중교통 접근성을 확인해야 합니다. 후보의 주 방문 국적과 소비 군집에 맞는 서비스만 소규모로 시범 운영하고, 이용률과 방문·소비 변화로 효과를 평가합니다.</p></section></div>;
  }

  if (report.purpose === "dispersion") {
    const sources = report.candidates?.high_concentration_districts || [];
    const candidateGroups = new Map();
    candidates.forEach((candidate) => {
      const code = candidate.district.sgg_cd;
      if (!candidateGroups.has(code)) candidateGroups.set(code, { district: candidate.district, sources: [] });
      const group = candidateGroups.get(code);
      if (!group.sources.some((source) => source.sgg_cd === candidate.source.sgg_cd)) group.sources.push(candidate.source);
    });
    const uniqueCandidates = [...candidateGroups.values()];
    const visitorOrder = districts.filter((row) => row.visitors != null).sort((a, b) => b.visitors - a.visitors);
    const spendingOrder = districts.filter((row) => row.spending != null).sort((a, b) => b.spending - a.spending);
    const distantGroups = new Map();
    (report.candidates?.distant_candidates || []).forEach(({ source, district }) => {
      const code = district.sgg_cd;
      if (!distantGroups.has(code)) distantGroups.set(code, { district, sources: [] });
      const group = distantGroups.get(code);
      if (!group.sources.some((item) => item.sgg_cd === source.sgg_cd)) group.sources.push(source);
    });
    const distantCandidates = [...distantGroups.values()];
    const renderCandidateParagraphs = (groups, resourceBased = false) => groups.map(({ district, sources: candidateSources }) => {
      const attraction = district.tourist_attraction_count == null
        ? "관광 명소 위치 자료가 확보되지 않아 목적지 자원 수는 판단할 수 없습니다."
        : district.tourist_attraction_rank <= 8
          ? `${formatNumber(district.tourist_attraction_count)}곳의 부산명소 위치가 확인되어 구·군 중 ${district.tourist_attraction_rank}위입니다. 명소 운영 시간과 대중교통 접근성을 확인한 명소 수와 주변 교통 접근을 함께 고려한 후보이며, 실제 운영 여부와 연결 노선은 추가 점검이 필요합니다.`
          : `${formatNumber(district.tourist_attraction_count)}곳의 부산명소 위치가 확인되며 구·군 중 ${district.tourist_attraction_rank}위입니다. 위치 수만으로 자원이 풍부하다고 판단하기 어려우므로 운영 여부, 이동시간, 다른 체험 콘텐츠를 추가로 확인해야 합니다.`;
      const access = district.transit_access;
      const accessLabel = (count, distance) => count == null || !access?.attraction_count
        ? `${distance} 접근 자료 없음`
        : `${distance}에 명소 ${count}/${access.attraction_count}곳(${(count / access.attraction_count * 100).toFixed(1)}%)`;
      const transport = access
        ? `교통 근거는 ${accessLabel(access.bus_stop_within_500m, "버스정류장 500m 이내")}, ${accessLabel(access.subway_station_within_1km, "도시철도역 1km 이내")}입니다.`
        : "목적지 주변 교통 접근 자료가 없어 접근성은 확인하지 못했습니다.";
      const districtName = t(district.name);
      const sourceNames = candidateSources.map((source) => t(source.name)).join(", ");
      const visitorRank = visitorOrder.findIndex((row) => row.sgg_cd === district.sgg_cd) + 1;
      const spendingRank = spendingOrder.findIndex((row) => row.sgg_cd === district.sgg_cd) + 1;
      return <p key={district.sgg_cd}><strong>{districtName}</strong>{topicParticle(districtName)} 방문객 {visitorRank}위·총 소비 {spendingRank}위입니다. {resourceBased ? `집중 지역 ${sourceNames}에서 직접 인접하지 않는 목적지 중 수집된 부산명소 수가 많아 관광자원 중심 분산 후보로 선정했습니다.` : `집중 지역 ${sourceNames}의 방문·소비를 인근 ${districtName}까지 연결하는 후보입니다. 출발 지역보다 두 지표가 모두 낮은 인접 지역으로, 연계 코스와 상권 연결을 검토합니다.`} {attraction} {transport}</p>;
    });
    const paragraphs = renderCandidateParagraphs(uniqueCandidates);
    const distantParagraphs = renderCandidateParagraphs(distantCandidates, true);
    const sourceText = sources.length ? `방문객과 총 소비가 모두 상위 8위 이내인 집중 지역은 ${sources.map((row) => `${t(row.name)}(방문 ${formatVisitors(row.visitors)}, 소비 ${formatSpending(row.spending)})`).join("; ")}입니다.` : "이번 기간에는 방문과 소비가 모두 상위권인 집중 지역이 없습니다.";
    const candidateNames = [...new Set([...uniqueCandidates, ...distantCandidates].map(({ district }) => t(district.name)))].join(", ");
    return <div className="monthly-report__longform"><p>{sourceText}</p>{sources.length ? <>
      <section className="monthly-report__dispersion-zone"><header><h3>집중 지역에서 인근 지역으로 분산</h3><p>관광객과 소비가 많은 지역을 출발점으로, 주변 구·군의 관광지와 상권까지 방문을 연결합니다.</p><p className="monthly-report__dispersion-method-note">명소와 주변 버스·도시철도 접근이 확인된 후보 중 교통 접근 비율과 명소 수를 우선 반영합니다.</p></header>{uniqueCandidates.length
        ? <div className="monthly-report__dispersion-evidence-row"><DispersionCandidateBars candidates={uniqueCandidates}/><div className="monthly-report__dispersion-candidate-copy">{paragraphs}</div><TransitAccessComparison districts={uniqueCandidates.map(({ district }) => district)}/></div>
        : <p>인접·방문·소비 조건과 관광명소·주변 교통 접근 근거를 함께 충족하는 후보가 없어 추천을 보류했습니다.</p>}</section>
      <section className="monthly-report__dispersion-zone"><header><h3>관광자원이 풍부한 원거리로 분산</h3><p>집중 지역과 비인접한 곳 중 부산명소 수 상위 {report.candidates?.distant_resource_rank_limit || 8}위 이내에서 관광자원이 많고 명소 주변 교통 접근이 확인되는 목적지를 우선 검토합니다.</p><p className="monthly-report__dispersion-method-note">부산명소 수는 수집된 위치 자료 기준입니다. 비인접 여부로 후보를 구분했으며, 실제 이동거리와 소요시간은 추가 확인이 필요합니다.</p></header>{distantCandidates.length
        ? <div className="monthly-report__dispersion-evidence-row"><DispersionCandidateBars candidates={distantCandidates} resourceBased/><div className="monthly-report__dispersion-candidate-copy">{distantParagraphs}</div><TransitAccessComparison districts={distantCandidates.map(({ district }) => district)}/></div>
        : <p>명소 수 상위 기준과 주변 교통 접근 근거를 함께 충족하는 비인접 목적지가 없어 원거리 추천을 보류했습니다.</p>}</section>
      <div className="monthly-report__dispersion-action"><h3>분산 추진 전 확인할 사항</h3><p>{candidateNames}에서 먼저 부산명소의 실제 운영 여부와 운영시간·휴관일·입장 조건을 확인하고, 집중 지역에서 후보 구까지 대중교통으로 이동하는 데 걸리는 시간과 막차·환승 여건을 현장에서 점검합니다. 명소 위치 수만으로는 방문객을 받아들일 준비가 됐는지 알 수 없으므로, 운영이 불규칙하거나 접근이 어려운 곳은 행사 대상에서 제외하거나 개선 조건을 먼저 정합니다.</p><p>현장 여건이 확인된 곳은 주변 음식점·상점과 협의해 다국어 안내물, 당일 사용 쿠폰, 지역 상권 할인 행사나 명소 연계 체험 행사를 소규모로 시범 운영할 수 있습니다. 행사 전후 참여 인원과 쿠폰 사용·상점 참여 실적을 기록하고, 같은 요일·비슷한 시기의 구·군 방문객과 소비 변화를 비교합니다. 행사 참여자 수만 늘고 지역 소비가 따라오지 않으면 구성과 안내 방식을 조정하고, 방문·소비 변화가 함께 확인될 때 확대 여부를 검토합니다.</p></div>
    </> : <p>이번 기간에는 방문객과 소비가 모두 상위권인 출발 집중 지역이 없어 분산 경로를 선정하지 않았습니다.</p>}</div>;
  }

  const visitors = districts.filter((row) => row.visitors != null).sort((a, b) => b.visitors - a.visitors);
  const spending = districts.filter((row) => row.spending != null).sort((a, b) => b.spending - a.spending);
  const visitorTotal = visitors.reduce((sum, row) => sum + Number(row.visitors), 0);
  const spendingTotal = spending.reduce((sum, row) => sum + Number(row.spending), 0);
  const topVisitorShare = visitorTotal ? visitors.slice(0, 3).reduce((sum, row) => sum + Number(row.visitors), 0) / visitorTotal * 100 : null;
  const topSpendingShare = spendingTotal ? spending.slice(0, 3).reduce((sum, row) => sum + Number(row.spending), 0) / spendingTotal * 100 : null;
  const visitorIncrease = [...districts].filter((row) => row.visitor_change?.percent != null).sort((a, b) => b.visitor_change.percent - a.visitor_change.percent)[0];
  const visitorDecrease = [...districts].filter((row) => row.visitor_change?.percent != null).sort((a, b) => a.visitor_change.percent - b.visitor_change.percent)[0];
  const spendIncrease = [...districts].filter((row) => row.spending_change?.percent != null).sort((a, b) => b.spending_change.percent - a.spending_change.percent)[0];
  const spendDecrease = [...districts].filter((row) => row.spending_change?.percent != null).sort((a, b) => a.spending_change.percent - b.spending_change.percent)[0];
  const yearVisitorIncrease = [...districts].filter((row) => row.visitor_year_change?.percent != null).sort((a, b) => b.visitor_year_change.percent - a.visitor_year_change.percent)[0];
  const yearVisitorDecrease = [...districts].filter((row) => row.visitor_year_change?.percent != null).sort((a, b) => a.visitor_year_change.percent - b.visitor_year_change.percent)[0];
  const yearSpendingIncrease = [...districts].filter((row) => row.spending_year_change?.percent != null).sort((a, b) => b.spending_year_change.percent - a.spending_year_change.percent)[0];
  const yearSpendingDecrease = [...districts].filter((row) => row.spending_year_change?.percent != null).sort((a, b) => a.spending_year_change.percent - b.spending_year_change.percent)[0];
  const divergent = districts.filter((row) => Number.isFinite(row.visitor_change?.percent) && Number.isFinite(row.spending_change?.percent)
    && Math.sign(row.visitor_change.percent) !== Math.sign(row.spending_change.percent));
  const industryComparisonLabel = isAnnual ? "전년 동기" : "전년 동월";
  const industrySummaries = divergent.flatMap((row) => {
    const totalChange = isAnnual ? row.spending_change : row.spending_year_change;
    const declines = (row.industry_spending_changes || []).filter((item) => item.amount < 0).sort((a, b) => a.amount - b.amount).slice(0, 2);
    if (!Array.isArray(row.industry_spending_changes) || !declines.length) return [];
    const industryText = declines.map((item) => `${item.industry} ${formatSpending(Math.abs(item.amount))} 감소${item.percent == null ? "" : `(${signedChange(item.percent)})`}`).join(", 다음은 ");
    const totalText = totalChange?.amount == null ? "" : `총 소비 ${industryComparisonLabel} ${describeChange(totalChange, formatSpending)}; `;
    return [`${t(row.name)}의 ${totalText}업종별 감소액은 ${industryText} 순으로 컸습니다`];
  });
  return <div className="monthly-report__longform">
    <div className="monthly-report__overview-row">
      <ConcentrationDonuts
        visitorShare={topVisitorShare}
        spendingShare={topSpendingShare}
        visitorRows={visitors.slice(0, 3).map((row) => ({ ...row, share: visitorTotal ? Number(row.visitors) / visitorTotal * 100 : null }))}
        spendingRows={spending.slice(0, 3).map((row) => ({ ...row, share: spendingTotal ? Number(row.spending) / spendingTotal * 100 : null }))}
      />
      <div className="monthly-report__overview-copy"><p>{report.period_label} 구·군 방문객 합계는 {formatVisitors(visitorTotal)}, 총 소비 합계는 {formatSpending(spendingTotal)}입니다. 방문객이 가장 많은 지역은 {visitors[0] ? `${t(visitors[0].name)}(${formatVisitors(visitors[0].visitors)})` : "자료 없음"}이고, 소비액이 가장 큰 지역은 {spending[0] ? `${t(spending[0].name)}(${formatSpending(spending[0].spending)})` : "자료 없음"}입니다. 상위 세 구·군은 방문객의 {topVisitorShare == null ? "자료 없음" : `${topVisitorShare.toFixed(1)}%`}, 소비액의 {topSpendingShare == null ? "자료 없음" : `${topSpendingShare.toFixed(1)}%`}를 차지합니다. 두 비율의 차이는 방문과 소비가 일부 지역에 모이는 정도가 서로 같은지 보여줍니다.</p></div>
    </div>
    <div className="monthly-report__change-row">
      <p>{currentBaseline} 방문객 변화율이 가장 높은 지역은 {visitorIncrease ? `${t(visitorIncrease.name)}(${signedChange(visitorIncrease.visitor_change.percent)}, ${describeChange(visitorIncrease.visitor_change, formatVisitors)})` : "자료 없음"}, 가장 낮은 지역은 {visitorDecrease ? `${t(visitorDecrease.name)}(${signedChange(visitorDecrease.visitor_change.percent)}, ${describeChange(visitorDecrease.visitor_change, formatVisitors)})` : "자료 없음"}입니다. 소비 변화율은 {spendIncrease ? `${t(spendIncrease.name)}(${signedChange(spendIncrease.spending_change.percent)}, ${describeChange(spendIncrease.spending_change, formatSpending)})` : "자료 없음"}에서 가장 높고 {spendDecrease ? `${t(spendDecrease.name)}(${signedChange(spendDecrease.spending_change.percent)}, ${describeChange(spendDecrease.spending_change, formatSpending)})` : "자료 없음"}에서 가장 낮습니다.</p>
      <ChangeComparisonCharts districts={districts} baseline={currentBaseline}/>
    </div>
    {!isAnnual && <p>전년 동월과 비교하면 방문객 증가율은 {yearVisitorIncrease ? `${t(yearVisitorIncrease.name)} ${signedChange(yearVisitorIncrease.visitor_year_change.percent)}` : "자료 없음"}에서 가장 높고, 감소율은 {yearVisitorDecrease ? `${t(yearVisitorDecrease.name)} ${signedChange(yearVisitorDecrease.visitor_year_change.percent)}` : "자료 없음"}에서 가장 큽니다. 소비 증가율은 {yearSpendingIncrease ? `${t(yearSpendingIncrease.name)} ${signedChange(yearSpendingIncrease.spending_year_change.percent)}` : "자료 없음"}, 감소율은 {yearSpendingDecrease ? `${t(yearSpendingDecrease.name)} ${signedChange(yearSpendingDecrease.spending_year_change.percent)}` : "자료 없음"}로 나타납니다. 전월 변화와 전년 동월 변화가 다르게 나타나는 지역은 계절성과 단기 변동을 구분해 살펴볼 필요가 있습니다.</p>}
    {divergent.length > 0 && <div className="monthly-report__anomaly-row">
      <h3>특이사항</h3>
      <p>방문객과 소비 변화 방향이 엇갈린 지역은 {divergent.map((row) => `${t(row.name)}(방문 ${signedChange(row.visitor_change.percent)}, 소비 ${signedChange(row.spending_change.percent)})`).join(", ")}입니다.{industrySummaries.length > 0 && <> {industryComparisonLabel} 업종별 소비 감소는 {industrySummaries.join(". ")}로 나타납니다. 감소액 차이는 소비 하락이 어느 업종에 크게 나타났는지 보여주는 점검 단서이며, 원인을 단정하지 않으므로 해당 업종의 결제 구성과 영업일·행사 여건을 추가로 확인할 필요가 있습니다.</>}</p>
      <DivergentChangeBars districts={divergent}/>
      <IndustryDeclineChart districts={divergent} periodType={report.period_type}/>
      <TransitAccessComparison districts={divergent}/>
    </div>}
  </div>;
}

export default function MonthlyPolicyReport() {
  const { t, i18n } = useTranslation();
  const [period, setPeriod] = useState(null);
  const [year, setYear] = useState("");
  const [endMonth, setEndMonth] = useState("");
  const [periodType, setPeriodType] = useState("annual");
  const [purpose, setPurpose] = useState("basic");
  const [report, setReport] = useState(null);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [busy, setBusy] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const months = useMemo(() => period?.months || monthsBetween(period?.start_ym, period?.end_ym), [period]);
  const years = useMemo(() => period?.years || [...new Set(months.map((value) => value.slice(0, 4)))].reverse(), [period, months]);
  const completeYears = useMemo(() => period?.complete_years || [], [period]);
  const selectableYears = periodType === "annual" ? completeYears : years;
  const monthLabel = (value) => formatMonth(value, i18n.resolvedLanguage);

  useEffect(() => {
    const controller = new AbortController();
    getMonthlyReportOptions(controller.signal).then(({ data }) => {
      setPeriod(data);
      const latestYear = data.default_ym.slice(0, 4);
      const initialYear = data.complete_years?.includes(latestYear) ? latestYear : data.complete_years?.[0] || latestYear;
      const initialMonths = data.months.filter((value) => value.startsWith(`${initialYear}-`));
      if (!data.complete_years?.length) setPeriodType("monthly");
      setYear(initialYear);
      setEndMonth(initialMonths.at(-1)?.slice(5, 7) || data.default_ym.slice(5, 7));
      setError("");
    })
      .catch((failure) => { if (!controller.signal.aborted) setError(failure.response?.data?.message || t("리포트 조회 기간을 불러오지 못했습니다.")); })
      .finally(() => { if (!controller.signal.aborted) setLoadingOptions(false); });
    return () => controller.abort();
  }, [t]);

  const generate = async (event) => {
    event.preventDefault();
    if (busy || !year || (periodType === "monthly" && !endMonth)) return;
    setBusy(true); setError(""); setReport(null);
    try {
      const payload = periodType === "annual"
        ? { period_type: "annual", year, purpose }
        : { period_type: "monthly", month: `${year}-${endMonth}`, purpose };
      const { data } = await createMonthlyReport(payload);
      setReport(data);
    }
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
    <header className="monthly-report__header"><h1>{t("관광 분석 리포트")}</h1></header>
    <div className="monthly-report__control-layout">
    <form className="monthly-report__filters" id="monthly-report-filters" onSubmit={generate}>
      <div className={`monthly-report__period-filters ${periodType === "monthly" ? "monthly-report__period-filters--annual" : "monthly-report__period-filters--year"}`}>
        <label><span>{t("분석 단위")}</span><select value={periodType} onChange={(event) => { const nextType = event.target.value; const nextYears = nextType === "annual" ? completeYears : years; const nextYear = nextYears.includes(year) ? year : nextYears[0] || ""; const nextMonths = months.filter((value) => value.startsWith(`${nextYear}-`)).sort(); setPeriodType(nextType); setYear(nextYear); setEndMonth(nextMonths.at(-1)?.slice(5, 7) || ""); setReport(null); }} disabled={loadingOptions || busy}><option value="annual" disabled={!completeYears.length}>{t("1년 전체")}</option><option value="monthly">{t("특정 연도·월")}</option></select></label>
        <label><span>{t("연도 선택")}</span><select value={year} onChange={(event) => { const nextYear = event.target.value; const available = months.filter((value) => value.startsWith(`${nextYear}-`)).sort(); setYear(nextYear); setEndMonth(available.at(-1)?.slice(5, 7) || ""); setReport(null); }} disabled={loadingOptions || busy || !selectableYears.length} required>{selectableYears.map((item) => <option key={item} value={item}>{item}{t("년")}</option>)}</select></label>
        {periodType === "monthly" && <label><span>{t("기준 월")}</span><select value={endMonth} onChange={(event) => { setEndMonth(event.target.value); setReport(null); }} disabled={loadingOptions || busy} required>{months.filter((value) => value.startsWith(`${year}-`)).map((value) => <option key={value} value={value.slice(5, 7)}>{monthLabel(value)}</option>)}</select></label>}
      </div>
      <div className="monthly-report__purpose-row">
        <label className="monthly-report__purpose-filter"><span>{t("분석 목적")}</span><select value={purpose} onChange={(event) => { setPurpose(event.target.value); setReport(null); }} disabled={busy}>{purposes.map(([key, title]) => <option key={key} value={key}>{t(title)}</option>)}</select></label>
      </div>
    </form>
    <aside className="monthly-report__export-panel" aria-label={t("리포트 작업")}>
      <button className="monthly-report__generate-button" type="submit" form="monthly-report-filters" aria-busy={busy} disabled={loadingOptions || busy || !year || (periodType === "annual" && !completeYears.length) || (periodType === "monthly" && !endMonth)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 12h6M9 16h6"/></svg>{busy ? <span className="monthly-report__generating-label"><span>{t("분석 리포트")}</span><span>{t("작성 중…")}</span></span> : <span>{t("리포트 생성")}</span>}</button>
      {report && <div className="monthly-report__exports"><button className="monthly-report__docx" type="button" onClick={downloadDocx} disabled={downloading}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5M14 3v5h5l-5-5Z"/><path d="M12 10v7m-3-3 3 3 3-3"/></svg>{downloading ? t("DOCX 저장 중…") : t("DOCX 저장")}</button><button className="monthly-report__print" type="button" onClick={() => window.print()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4a1 1 0 0 1-1-1v-5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5a1 1 0 0 1-1 1h-3M7 14h10v7H7zM17 11h1"/></svg>{t("인쇄 / PDF 저장")}</button></div>}
    </aside>
    </div>
    {error && <div className="monthly-report__error" role="alert">{t(error)}</div>}
    {loadingOptions && <div className="monthly-report__state"><LoadingSpinner label={t("자료 기간을 확인하는 중입니다.")} /></div>}
    {busy && <div className="monthly-report__state" role="status"><LoadingSpinner label={t("방문·소비 자료를 비교하고 해석을 작성하는 중입니다.")} /></div>}
    {report && <div className="monthly-report__generated"><PlainTextReport report={report}/></div>}
  </article>;
}
