export default function DashboardSkeleton({ variant }) {
  if (variant === "metric") return <span className="dashboard-skeleton dashboard-skeleton--metric" aria-hidden="true"><span className="dashboard-skeleton__metric" /></span>;
  return (
    <div className={`dashboard-skeleton dashboard-skeleton--${variant}`} aria-hidden="true">
      {variant === "countries" ? Array.from({ length: 3 }, (_, index) => (
          <div className="dashboard-skeleton__country" key={index}>
            <span /><span /><span />
          </div>
        )) : variant === "industry" ? <><span className="dashboard-skeleton__donut" /><div className="dashboard-skeleton__rows">{Array.from({ length: 7 }, (_, index) => <span key={index} />)}</div></>
        : variant === "trend" ? <div className="dashboard-skeleton__plot"><span /><span /><span /></div>
          : <>{[0, 1].map((column) => <div className="dashboard-skeleton__rows" key={column}>{Array.from({ length: 5 }, (_, index) => <span key={index} />)}</div>)}</>}
    </div>
  );
}
