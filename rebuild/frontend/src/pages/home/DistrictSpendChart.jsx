function formatTenThousandWon(value) {
  return (value / 10000).toLocaleString("ko-KR", { maximumFractionDigits: 1 });
}

export default function DistrictSpendChart({ data }) {
  const maximum = Math.max(1, ...data.map((row) => row.value));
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
        <ol className="dashboard-bar-list">
          {data.map((row, index) => (
            <li key={row.name}>
              <span className="dashboard-bar-list__rank">{index + 1}{"\uC704"}</span>
              <span className="dashboard-bar-list__name">{row.name}</span>
              <span className="dashboard-bar-list__track">
                <i style={{ width: `${Math.max(2, (row.value / maximum) * 100)}%` }} />
              </span>
              <b>{formatTenThousandWon(row.value)}</b>
            </li>
          ))}
        </ol>
      ) : <p className="dashboard-card__empty">{"\uD45C\uC2DC\uD560 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."}</p>}
    </section>
  );
}
