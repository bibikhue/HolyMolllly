function formatTenThousandWon(value) {
  return (value / 10000).toLocaleString("ko-KR", { maximumFractionDigits: 0 });
}

export default function IndustrySpendSummary({ data }) {
  const maximum = Math.max(1, ...data.map((row) => row.value));
  return (
    <section className="dashboard-panel dashboard-panel--industries">
      <div className="dashboard-panel__heading">
        <div><p className="dashboard-kicker">SPENDING BY INDUSTRY</p><h2>업종별 카드 소비액</h2></div>
        <span>단위: 만원</span>
      </div>
      {data.length ? <ol className="dashboard-bar-list dashboard-bar-list--compact">{data.map((row, index) => (
        <li key={row.name}>
          <span className="dashboard-bar-list__rank">{index + 1}위</span>
          <span className="dashboard-bar-list__name">{row.name}</span>
          <span className="dashboard-bar-list__track"><i style={{ width: `${Math.max(2, row.value / maximum * 100)}%` }} /></span>
          <b>{formatTenThousandWon(row.value)}</b>
        </li>
      ))}</ol> : <p className="dashboard-card__empty">표시할 데이터가 없습니다.</p>}
    </section>
  );
}
