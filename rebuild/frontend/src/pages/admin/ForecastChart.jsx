import { useState } from "react";

const number = value => Math.round(value).toLocaleString("ko-KR");

export default function ForecastChart({ market, title, origin }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const history = market.history, future = market.forecasts;
  const dates = [...history.map(row => row.month), ...future.map(row => row.month)];
  const width = 1000, height = 360, left = 78, right = 26, top = 28, bottom = 48;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maximum = Math.max(1, ...history.map(row => row.count), ...future.flatMap(row => [row.baseline, row.predicted])) * 1.15;
  const x = index => left + index * plotWidth / (dates.length - 1);
  const y = value => top + (1 - value / maximum) * plotHeight;
  const path = rows => rows.map(([index, value], position) => `${position ? "L" : "M"}${x(index)},${y(value)}`).join(" ");
  const anchor = [history.length - 1, history.at(-1).count];
  const baseline = [anchor, ...future.map((row, index) => [history.length + index, row.baseline])];
  const predicted = [anchor, ...future.map((row, index) => [history.length + index, row.predicted])];
  const activeDate = activeIndex === null ? null : dates[activeIndex];
  const activeActual = activeIndex === null ? null : history[activeIndex];
  const activeForecast = activeIndex === null ? null : future[activeIndex - history.length];
  const tooltipRows = activeActual ? [{ label: "실제", value: `${number(activeActual.count)}명`, color: "#173c53" }] : activeForecast ? [
    { label: "기준 예측", value: `${number(activeForecast.baseline)}명`, color: "#9baaba" },
    { label: "조건 변경 후", value: `${number(activeForecast.predicted)}명`, color: "#0584c5" },
    { label: "기준 대비", value: `${activeForecast.predicted > activeForecast.baseline ? "+" : ""}${number(activeForecast.predicted - activeForecast.baseline)}명`, color: "#728797" },
  ] : [];
  const tooltipWidth = 270;
  const tooltipX = activeIndex === null ? 0 : Math.min(width - right - tooltipWidth, Math.max(left, x(activeIndex) + (activeIndex > (dates.length - 1) / 2 ? -tooltipWidth - 16 : 16)));
  return <div className="forecast-chart__scroll">
    <svg className="forecast-chart" viewBox={`0 0 ${width} ${height}`} role="group" aria-label={`${title}. ${dates[0]}부터 ${dates.at(-1)}까지 실제 방문객 수와 향후 3개월 기준 예측 및 조건 변경 후 예측 비교`} onPointerLeave={() => setActiveIndex(null)} onKeyDown={event => { if (event.key === "Escape") setActiveIndex(null); }}>
      <rect x={x(anchor[0])} y={top} width={width - right - x(anchor[0])} height={plotHeight} fill="#f1f8fc" />
      {[0, 1, 2, 3, 4].map(index => {
        const value = maximum * index / 4;
        return <g key={index}><line x1={left} x2={width - right} y1={y(value)} y2={y(value)} stroke="#e2eaf0" /><text x={left - 12} y={y(value) + 4} textAnchor="end">{number(value)}</text></g>;
      })}
      <text x={left} y={14}>관광객 수 (명)</text>
      {dates.map((date, index) => <text key={date} x={x(index)} y={height - 20} textAnchor="middle">{date.replace("-", ".")}</text>)}
      <line x1={x(anchor[0])} x2={x(anchor[0])} y1={top} y2={height - bottom} stroke="#9bb5c5" strokeDasharray="4 5" />
      <text x={x(anchor[0]) + 10} y={top + 16}>추론 기준 {origin.replace("-", ".")}</text>
      <path d={path(history.map((row, index) => [index, row.count]))} fill="none" stroke="#173c53" strokeWidth="3" />
      <path d={path(baseline)} fill="none" stroke="#9baaba" strokeWidth="3" strokeDasharray="7 5" />
      <path d={path(predicted)} fill="none" stroke="#0584c5" strokeWidth="3" strokeDasharray="7 4" />
      {history.map((row, index) => <circle key={row.month} cx={x(index)} cy={y(row.count)} r="4" fill="#173c53"><title>{row.month} 실제: {number(row.count)}명</title></circle>)}
      {future.map((row, index) => <g key={row.month}>
        <circle cx={x(history.length + index)} cy={y(row.baseline)} r="5" fill="#fff" stroke="#9baaba" strokeWidth="2"><title>{row.month} 기준 예측: {number(row.baseline)}명</title></circle>
        <circle cx={x(history.length + index)} cy={y(row.predicted)} r="5" fill="#0584c5"><title>{row.month} 조건 변경 후: {number(row.predicted)}명, 기준 대비 {number(row.predicted - row.baseline)}명</title></circle>
      </g>)}
      {dates.map((date, index) => {
        const start = Math.max(left, x(index) - plotWidth / (dates.length - 1) / 2);
        const end = Math.min(width - right, x(index) + plotWidth / (dates.length - 1) / 2);
        const actual = history[index], forecast = future[index - history.length];
        const label = actual ? `${date} 실제 ${number(actual.count)}명` : `${date} 기준 예측 ${number(forecast.baseline)}명, 조건 변경 후 ${number(forecast.predicted)}명`;
        return <rect key={date} className="forecast-chart__hit" data-month={date} x={start} y={top} width={end - start} height={plotHeight} fill="transparent" tabIndex={0} role="button" aria-label={label}
          onPointerEnter={() => setActiveIndex(index)} onPointerMove={() => setActiveIndex(index)} onPointerDown={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)} onBlur={() => setActiveIndex(null)}
          onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveIndex(index); } }} />;
      })}
      {activeDate && <g className="forecast-chart__hover" pointerEvents="none">
        <line x1={x(activeIndex)} x2={x(activeIndex)} y1={top} y2={height - bottom} stroke="#558da9" strokeDasharray="3 4" />
        {activeActual ? <circle cx={x(activeIndex)} cy={y(activeActual.count)} r="7" fill="#173c53" stroke="#fff" strokeWidth="2" /> : <>
          <circle cx={x(activeIndex)} cy={y(activeForecast.baseline)} r="7" fill="#fff" stroke="#9baaba" strokeWidth="2" />
          <circle cx={x(activeIndex)} cy={y(activeForecast.predicted)} r="7" fill="#0584c5" stroke="#fff" strokeWidth="2" />
        </>}
        <g className="forecast-chart__tooltip" role="tooltip" data-month={activeDate} transform={`translate(${tooltipX},${top + 28})`}>
          <rect width={tooltipWidth} height={48 + tooltipRows.length * 28} rx="8" fill="#fff" stroke="#c9dbe7" />
          <text x="16" y="25" className="forecast-chart__tooltip-title">{activeDate.slice(0, 4)}년 {Number(activeDate.slice(5))}월{activeForecast ? ` · ${activeForecast.horizon}개월 후` : ""}</text>
          {tooltipRows.map((row, index) => <g key={row.label}>
            <circle cx="19" cy={51 + index * 28} r="4" fill={row.color} />
            <text x="32" y={56 + index * 28}>{row.label}</text><text x={tooltipWidth - 16} y={56 + index * 28} textAnchor="end" className="forecast-chart__tooltip-value">{row.value}</text>
          </g>)}
        </g>
      </g>}
    </svg>
  </div>;
}
