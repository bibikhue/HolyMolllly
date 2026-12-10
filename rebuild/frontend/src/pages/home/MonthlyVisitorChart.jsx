import { useEffect, useState } from "react";
import DashboardSkeleton from "./DashboardSkeleton.jsx";
import LineChart from "../../components/LineChart.jsx";
import { monthlyVisitorSeries } from "./monthlyVisitorSeries.js";

export default function MonthlyVisitorChart({ data }) {
  const [forecast, setForecast] = useState(null);
  const [forecastError, setForecastError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch("/data/home-forecast.json", { signal: controller.signal, cache: "no-store" })
      .then(response => { if (!response.ok) throw new Error("Forecast unavailable"); return response.json(); })
      .then(value => { if (!controller.signal.aborted) setForecast(value); })
      .catch(() => { if (!controller.signal.aborted) setForecastError("3개월 예측 자료를 불러오지 못했습니다."); });
    return () => controller.abort();
  }, []);
  const { series, hasForecast, issue } = monthlyVisitorSeries(data, forecast);
  const maximum = Math.max(0, ...series.flatMap(item => item.y).filter(Number.isFinite));
  const magnitude = maximum > 0 ? 10 ** Math.floor(Math.log10(maximum / 3)) : 1;
  const step = ([1, 2, 5, 10].find((value) => value * magnitude >= maximum / 3) ?? 10) * magnitude;
  const ticks = maximum > 0 ? Array.from({ length: Math.ceil(maximum / step) + 1 }, (_, index) => index * step) : [0];
  const quarterGuides = data.visitorMonths.filter((_, index) => index > 0 && index % 3 === 0).map((month) => ({
    type: "line", xref: "x", yref: "paper",
    x0: `${month}-01`, x1: `${month}-01`, y0: 0, y1: 1,
    layer: "below", line: { color: "#e8eef5", width: 1, dash: "dot" },
  }));
  return (
    <section className="dashboard-panel dashboard-panel--trend">
      <div className="dashboard-panel__heading"><h2>최근 1년 외국인 관광객 방문 추이 및 3개월 전망</h2></div>
      <div className="dashboard-trend-legend"><span><i />실제</span>{hasForecast && <span><i />예측</span>}</div>
      {data.loading ? <DashboardSkeleton variant="trend" /> : <LineChart
        title="월별 외국인 방문객 수 및 향후 3개월 예측" showTitle={false} showLegend={false} series={series} responsive height={230} lineWidth={3} formatValue={value => Math.round(value).toLocaleString("ko-KR")}
        plotShapes={quarterGuides}
        plotMargin={{ t: 8, r: 8, b: 48, l: 68 }} yTitle="방문객(명)" unit="명"
        xAxis={{ tickangle: 0, dtick: "M3", tick0: data.visitorMonths.length ? `${data.visitorMonths[0]}-01` : undefined, tickformat: "%Y/%m", tickfont: { size: 12, color: "#8492a3" }, title: { text: "방문 연월", font: { size: 14, color: "#526477" }, standoff: 16 } }}
        yAxis={{ tickvals: ticks, ticktext: ticks.map((value) => value >= 10000 ? `${(value / 10000).toLocaleString("ko-KR")}만` : value.toLocaleString("ko-KR")), gridcolor: "#e8eef5", gridwidth: 1, griddash: "dot", tickfont: { size: 12, color: "#8492a3" }, title: { text: "방문객(명)", font: { size: 14, color: "#526477" }, standoff: 16 } }}
      />}
      {!data.loading && (issue || forecastError) && <p className="dashboard-trend-status" role="status">{issue || forecastError}</p>}
    </section>
  );
}
