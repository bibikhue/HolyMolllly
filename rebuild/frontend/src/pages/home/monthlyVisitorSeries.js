const observedSeries = data => ({
  name: "실제 방문객 수",
  x: data.visitorMonths.map(month => `${month}-01`), y: data.visitorValues,
  color: "#2878f0",
  marker: { size: 8, color: "#fff", line: { color: "#2878f0", width: 2 }, symbol: "circle" },
});

function nextMonth(month, horizon) {
  const [year, value] = month.split("-").map(Number);
  const date = new Date(Date.UTC(year, value - 1 + horizon, 1));
  return date.toISOString().slice(0, 7);
}

export function monthlyVisitorSeries(data, forecast) {
  const series = data.visitorMonths.length ? [observedSeries(data)] : [];
  if (!forecast || !series.length) return { series, hasForecast: false, issue: "" };
  const lastMonth = data.visitorMonths.at(-1), lastValue = data.visitorValues.at(-1);
  if (lastMonth !== forecast.origin_month || !Number.isFinite(lastValue) || !Number.isFinite(forecast.origin_actual_count) || Math.abs(lastValue - forecast.origin_actual_count) > 1e-6) {
    return { series, hasForecast: false, issue: "실측 자료와 예측 기준이 달라 예측 자료 갱신이 필요합니다." };
  }
  if (forecast.district_count !== 16 || !Array.isArray(forecast.forecasts) || forecast.forecasts.length !== 3 || !forecast.forecasts.every((row, index) => row.horizon === index + 1 && row.month === nextMonth(lastMonth, index + 1) && Number.isFinite(row.count) && row.count >= 0)) {
    return { series, hasForecast: false, issue: "3개월 예측 자료를 확인하지 못했습니다." };
  }
  series.push({
    name: "향후 3개월 예측",
    x: [`${lastMonth}-01`, ...forecast.forecasts.map(row => `${row.month}-01`)],
    y: [lastValue, ...forecast.forecasts.map(row => row.count)], color: "#e34b4b",
    marker: { size: [0, 8, 8, 8], color: "#fff", line: { color: "#e34b4b", width: [0, 2, 2, 2] }, symbol: "circle" },
  });
  return { series, hasForecast: true, issue: "" };
}
