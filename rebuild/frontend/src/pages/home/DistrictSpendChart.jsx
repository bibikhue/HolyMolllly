function formatTenThousandWon(value) {
  return (value / 10000).toLocaleString("ko-KR", { maximumFractionDigits: 1 });
}

export default function DistrictSpendChart({ data }) {
  const leaders = data.slice(0, 3);
  const remaining = data.slice(3);
  return (
    <section className="dashboard-panel dashboard-panel--districts">
      <div className="dashboard-panel__heading">
        <div>
          <p className="dashboard-kicker">SPENDING BY DISTRICT</p>
          <h2>{"\uAD6C\u00B7\uAD70\uBCC4 \uCE74\uB4DC \uC18C\uBE44\uC561"}</h2>
        </div>
        <span>{"\uB2E8\uC704: \uB9CC\uC6D0"}</span>
      </div>
      {data.length ? (
        <>
          <div className="dashboard-district-leaders" aria-label="소비 상위 3개 구·군">
            {leaders.map((row, index) => (
              <article className={`dashboard-district-leader dashboard-district-leader--${index + 1}`} key={row.name}>
                <span>{index + 1}{"\uC704"}</span>
                <strong>{row.name}</strong>
                <b>{formatTenThousandWon(row.value)}<small>만원</small></b>
              </article>
            ))}
          </div>
          {remaining.length > 0 && (
            <ol className="dashboard-district-ranking" start="4" aria-label="그 외 구·군 소비 순위">
              {remaining.map((row, index) => (
                <li key={row.name}>
                  <span>{index + 4}위</span>
                  <strong>{row.name}</strong>
                  <b>{formatTenThousandWon(row.value)}</b>
                </li>
              ))}
            </ol>
          )}
        </>
      ) : <p className="dashboard-card__empty">{"\uD45C\uC2DC\uD560 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."}</p>}
    </section>
  );
}
