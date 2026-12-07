import { useTranslation } from "react-i18next";
import "./TransitJourney.css";

const LINE_COLORS = { L1: "#bd4e1b", L2: "#43833d", L3: "#856518", L4: "#34789a" };

function TransportIcon({ kind }) {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "rail" ? <>
      <rect x="5" y="3" width="14" height="15" rx="3" />
      <rect x="8" y="6" width="8" height="5" rx="1" />
      <path d="m8 18-2 3m10-3 2 3M8 21h8" />
      <circle cx="8.5" cy="14.5" r=".7" fill="currentColor" stroke="none" /><circle cx="15.5" cy="14.5" r=".7" fill="currentColor" stroke="none" />
    </> : kind === "bus" ? <>
      <rect x="4" y="4" width="16" height="14" rx="3" />
      <path d="M4 11h16M12 5v6M2 8v5m20-5v5M7 18v2m10-2v2" />
      <circle cx="8" cy="14.5" r=".8" fill="currentColor" stroke="none" /><circle cx="16" cy="14.5" r=".8" fill="currentColor" stroke="none" />
    </> : <>
      <circle cx="13" cy="4" r="1.8" />
      <path d="m10.5 8.5-2.5 2-2 3m4.5-5 2.5.5 2 4 3 .5M12 9l-2 6 3 3 1 4m-4-7-2 4-3 2" />
    </>}
  </svg>;
}

export default function TransitJourney({ journey }) {
  const { t } = useTranslation();
  return <ol className="transit-journey" aria-label={t("대중교통 이동 구간")}>
    {journey.map((step, index) => {
      const isRail = step.kind === "rail";
      const isBus = step.kind === "bus";
      const mode = isRail ? t("{{line}}호선", { line: step.line_id.replace("L", "") }) : isBus ? t("버스 {{route}}", { route: step.route_name }) : t("도보");
      return <li className={`transit-journey__step transit-journey__step--${step.kind}`} key={`${step.kind}-${index}`} style={isRail ? { "--journey-accent": LINE_COLORS[step.line_id] || "#3c5e79" } : undefined}>
        <div className="transit-journey__marker"><TransportIcon kind={step.kind} /></div>
        <div className="transit-journey__times">
          <time aria-label={`${t("출발 시각")} ${step.departure_time}`}>{step.departure_time}</time>
          <time aria-label={`${t("예상 도착")} ${step.arrival_time}`}>{step.arrival_time}</time>
        </div>
        <div className="transit-journey__body">
          <div className="transit-journey__route">
            <span className="transit-journey__mode">{mode}</span>
            <span className="transit-journey__places">{step.from_name}<span className="transit-journey__arrow" aria-hidden="true">→</span>{step.to_name}</span>
          </div>
          <div className="transit-journey__details">
            {isRail && step.stop_count > 0 && <span>{t("{{count}}정거장", { count: step.stop_count })}</span>}
            {isRail && step.wait_minutes > 0 && <span>{t("승차 전 대기 {{count}}분", { count: step.wait_minutes })}</span>}
            {isBus && <span>{t("예상 운행 시각")}</span>}
            {isBus && step.wait_estimate_minutes > 0 && <span>{t("탑승 전 대기 약 {{count}}분", { count: step.wait_estimate_minutes })}</span>}
            {step.kind === "walk" && <span>{t("직선거리 약 {{count}}m", { count: step.distance_m })}</span>}
          </div>
        </div>
        <div className="transit-journey__duration">
          <strong>{t("{{count}}분", { count: step.minutes })}</strong>
          <span>{t(isRail ? "탑승 시간" : "추정 시간")}</span>
        </div>
      </li>;
    })}
  </ol>;
}
