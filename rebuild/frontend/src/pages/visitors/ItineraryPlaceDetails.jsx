import { useTranslation } from "react-i18next";
import { homepageUrl } from "./themePlaceDetails.js";
import "./ItineraryPlaceDetails.css";

function DetailFields({ place }) {
  const { t } = useTranslation();
  const operations = [...new Set([place.usage_day, place.operating_hours].filter(Boolean))];
  if (place.holiday) operations.push(`${t("휴무일")}: ${place.holiday}`);
  const website = homepageUrl(place.homepage);
  const hasDetails = Boolean(place.address || operations.length || place.usage_amount || website);
  return hasDetails ? <dl>
    {place.address && <><dt>{t("주소")}</dt><dd>{place.address}</dd></>}
    {operations.length > 0 && <><dt>{t("운영 안내")}</dt><dd>{operations.join("\n")}</dd></>}
    {place.usage_amount && <><dt>{t("이용요금")}</dt><dd>{place.usage_amount}</dd></>}
    {website && <><dt>{t("홈페이지")}</dt><dd><a href={website} target="_blank" rel="noreferrer">{t("홈페이지 열기")} ↗</a></dd></>}
  </dl> : <p>{t("등록된 장소 정보가 없습니다.")}</p>;
}

export default function ItineraryPlaceDetails({ stop }) {
  const { t } = useTranslation();
  return <li className="itinerary-place-item">
    <details className="itinerary-place-details">
      <summary>
        <time>{stop.arrival}</time><strong>{stop.name}</strong>
        <span className="itinerary-place-details__duration">{stop.travel_minutes === null ? t("이동 시간 확인 필요") : stop.travel_minutes > 0 ? t("이동 {{count}}분", { count: stop.travel_minutes }) : ""}{stop.travel_minutes !== 0 ? " · " : ""}{t("체류 {{count}}분", { count: stop.visit_minutes })}</span>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </summary>
      <div className="itinerary-place-details__body">
        {stop.place_details?.length > 1 ? stop.place_details.map((place, index) => <section className="itinerary-place-details__venue" key={`${place.name}-${index}`}><h4>{place.name}</h4><DetailFields place={place} /></section>) : <DetailFields place={stop} />}
      </div>
    </details>
  </li>;
}
