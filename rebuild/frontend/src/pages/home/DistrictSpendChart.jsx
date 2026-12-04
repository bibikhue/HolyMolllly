import DashboardSkeleton from "./DashboardSkeleton.jsx";
import { useState } from "react";

const PAGE_SIZE = 5;

function formatTenThousandWon(value) {
  return (value / 10000).toLocaleString("ko-KR", { maximumFractionDigits: 1 });
}

function DistrictRankTable({ rows, startRank, total }) {
  return (
    <table className="dashboard-district-table" aria-label={`구·군 카드 소비액 ${startRank}~${startRank + rows.length - 1}위`}>
      <thead><tr><th scope="col">순위</th><th scope="col">구·군</th><th scope="col">소비액(만원)</th><th scope="col">비율</th></tr></thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={row.name} className={startRank + index <= 3 ? "is-top-three" : ""}>
            <td><span className="dashboard-district-rank">{startRank + index}위</span></td>
            <th scope="row">{row.name}</th>
            <td>{formatTenThousandWon(row.value)}</td>
            <td className="dashboard-district-table__share">{(total > 0 ? row.value / total * 100 : 0).toFixed(1)}%</td>
          </tr>
        ))}
        {Array.from({ length: Math.max(0, PAGE_SIZE - rows.length) }, (_, index) => (
          <tr key={`empty-${index}`} className="dashboard-district-table__spacer" aria-hidden="true"><td colSpan="4" /></tr>
        ))}
      </tbody>
    </table>
  );
}

export default function DistrictSpendChart({ data, month, loading = false }) {
  const [page, setPage] = useState(0);
  const monthNumber = Number(String(month ?? "").replace(/-/g, "").slice(4, 6));
  const monthLabel = monthNumber >= 1 && monthNumber <= 12 ? `${monthNumber}월 기준` : "";
  const ranked = data
    .map((row) => ({ ...row, value: Number(row.value) }))
    .filter((row) => Number.isFinite(row.value) && row.value >= 0)
    .sort((a, b) => b.value - a.value);
  const maximum = Math.max(1, ...ranked.map((row) => row.value));
  const total = ranked.reduce((sum, row) => sum + row.value, 0);
  const pageCount = Math.max(1, Math.ceil(ranked.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const startIndex = currentPage * PAGE_SIZE;
  const visibleRows = ranked.slice(startIndex, startIndex + PAGE_SIZE);
  return (
    <section className="dashboard-panel dashboard-panel--districts">
      <div className="dashboard-panel__heading dashboard-district-heading">
        <h2>구·군별 외국인 카드 소비</h2>
        {monthLabel && <span className="dashboard-district-month">{monthLabel}</span>}
      </div>
      {loading ? <DashboardSkeleton variant="districts" /> : ranked.length ? (
        <div className="dashboard-district-comparison">
          <div className="dashboard-district-bars">
            <ol className="dashboard-district-bars__list" aria-label="카드 소비액 상위 5개 구·군">
              {ranked.slice(0, PAGE_SIZE).map((row, index) => (
                <li key={row.name} className={index < 3 ? "is-top-three" : ""}>
                  <div className="dashboard-district-bars__label">
                    <span className="dashboard-district-rank">{index + 1}위</span>
                    <strong>{row.name}</strong>
                  </div>
                  <div className="dashboard-district-bars__measure">
                    <div className="dashboard-district-bars__track">
                      <div className="dashboard-district-bars__fill" style={{ width: `${row.value / maximum * 100}%` }} />
                    </div>
                    <b>{formatTenThousandWon(row.value)}<small>만원</small></b>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="dashboard-district-paged-table">
            <DistrictRankTable rows={visibleRows} startRank={startIndex + 1} total={total} />
            <nav className="dashboard-district-pagination" aria-label="구·군 소비액 순위표 페이지">
              <button type="button" onClick={() => setPage(currentPage - 1)} disabled={currentPage === 0} aria-label="이전 순위 페이지"><span aria-hidden="true">‹</span></button>
              <span role="status" aria-live="polite">{currentPage + 1} / {pageCount}</span>
              <button type="button" onClick={() => setPage(currentPage + 1)} disabled={currentPage === pageCount - 1} aria-label="다음 순위 페이지"><span aria-hidden="true">›</span></button>
            </nav>
          </div>
        </div>
      ) : <p className="dashboard-card__empty">표시할 데이터가 없습니다.</p>}
    </section>
  );
}
