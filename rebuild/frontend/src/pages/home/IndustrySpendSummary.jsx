import DashboardSkeleton from "./DashboardSkeleton.jsx";
import { useId, useState } from "react";

function formatTenThousandWon(value) {
  return (value / 10000).toLocaleString("ko-KR", { maximumFractionDigits: 0 });
}

const INDUSTRY_COLORS = ["#3276ed", "#60a5fa", "#38b9b0", "#a78bdf", "#f3b65b", "#ee8d91", "#9caec4"];

export default function IndustrySpendSummary({ data, month, loading = false }) {
  const monthNumber = Number(String(month ?? "").replace(/-/g, "").slice(4, 6));
  const monthLabel = monthNumber >= 1 && monthNumber <= 12 ? `${monthNumber}월 기준` : "";
  const [activeName, setActiveName] = useState(null);
  const tooltipId = useId();
  const rows = data
    .map((row) => ({ ...row, value: Number(row.value) }))
    .filter((row) => Number.isFinite(row.value) && row.value > 0);
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const { segments } = rows.reduce((result, row, index) => {
    const end = result.position + row.value / total * 100;
    return {
      position: end,
      segments: [...result.segments, { ...row, start: result.position, share: end - result.position, color: INDUSTRY_COLORS[index % INDUSTRY_COLORS.length] }],
    };
  }, { position: 0, segments: [] });
  const active = segments.find((row) => row.name === activeName);
  return (
    <section className="dashboard-panel dashboard-panel--industries">
      <div className="dashboard-panel__heading dashboard-district-heading">
        <h2>업종별 카드 소비액</h2>
        {monthLabel && <span className="dashboard-district-month">{monthLabel}</span>}
      </div>
      {loading ? <DashboardSkeleton variant="industry" /> : total > 0 ? (
        <div className="dashboard-industry-chart" onPointerLeave={() => setActiveName(null)}>
          <div className="dashboard-industry-donut">
            <svg viewBox="0 0 100 100" className="dashboard-industry-donut__ring" aria-label="업종별 카드 소비액 비중">
              {segments.map((row) => {
                const gap = segments.length === 1 ? 0 : Math.min(0.65, row.share * 0.18);
                return (
                  <circle
                    key={row.name}
                    cx="50" cy="50" r="42" pathLength="100"
                    fill="none" stroke={row.color} strokeWidth="14"
                    strokeDasharray={`${row.share - gap} ${100 - row.share + gap}`}
                    transform={`rotate(${row.start * 3.6 - 90 + gap * 1.8} 50 50)`}
                    className={`dashboard-industry-donut__segment${active && active.name !== row.name ? " is-muted" : ""}${active?.name === row.name ? " is-active" : ""}`}
                    onPointerEnter={() => setActiveName(row.name)}
                    onPointerLeave={() => setActiveName(null)}
                    aria-hidden="true"
                  />
                );
              })}
            </svg>
            <div className="dashboard-industry-donut__total">
              <span>총 소비액</span>
              <strong>{formatTenThousandWon(total)}</strong>
              <small>만원</small>
            </div>
            {active && (
              <div className="dashboard-industry-tooltip" id={tooltipId} role="tooltip">
                <span><i style={{ backgroundColor: active.color }} />{active.name}</span>
                <strong>{active.share.toLocaleString("ko-KR", { maximumFractionDigits: 2 })}%</strong>
                <small>{formatTenThousandWon(active.value)}만원</small>
              </div>
            )}
          </div>
          <ul className="dashboard-industry-legend">
            {segments.map((row) => (
              <li key={row.name}>
                <button
                  type="button"
                  className={active?.name === row.name ? "is-active" : ""}
                  onPointerEnter={() => setActiveName(row.name)}
                  onFocus={() => setActiveName(row.name)}
                  onBlur={() => setActiveName(null)}
                  onClick={() => setActiveName(activeName === row.name ? null : row.name)}
                  onKeyDown={(event) => { if (event.key === "Escape") setActiveName(null); }}
                  aria-label={`${row.name}, ${formatTenThousandWon(row.value)}만원, ${row.share.toLocaleString("ko-KR", { maximumFractionDigits: 2 })}%`}
                  aria-describedby={active?.name === row.name ? tooltipId : undefined}
                >
                  <i style={{ backgroundColor: row.color }} aria-hidden="true" />
                  <span>{row.name}</span>
                  <b>{formatTenThousandWon(row.value)}</b>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : <p className="dashboard-card__empty">표시할 데이터가 없습니다.</p>}
    </section>
  );
}
