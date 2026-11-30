import LineChart from "../../components/LineChart.jsx";

export default function MonthlyVisitorChart({ data }) {
  const series = data.visitorMonths.length ? [{
    name: "방문객 수",
    x: data.visitorMonths.map((month) => `${month}-01`),
    y: data.visitorValues,
    color: "#2878f0",
  }] : [];
  return (
    <section className="dashboard-panel dashboard-panel--trend">
      <div className="dashboard-panel__heading"><div><p className="dashboard-kicker">VISITOR TREND</p><h2>최근 1년간 외국인 관광객 방문 추이</h2></div><span>단위: 명</span></div>
      <LineChart title="월별 외국인 방문객 수" showTitle={false} series={series} responsive height={220} lineWidth={3} plotMargin={{ t: 8, r: 8, b: 44, l: 54 }} yTitle="방문객" unit="명" xAxis={{ tickangle: 0, dtick: "M1", tickformat: "%-m월", title: { text: "월" } }} />
    </section>
  );
}
