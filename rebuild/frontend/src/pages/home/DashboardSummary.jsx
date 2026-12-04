import DashboardSkeleton from "./DashboardSkeleton.jsx";
import firstRank from "../../assets/rankings/1st-v6.png";
import secondRank from "../../assets/rankings/2nd-v6.png";
import thirdRank from "../../assets/rankings/3rd-v6.png";
import taiwanFlag from "../../national_flag/tw.svg";
import japanFlag from "../../national_flag/jp.svg";
import chinaFlag from "../../national_flag/cn.svg";
import usaFlag from "../../national_flag/us.svg";
import hongKongFlag from "../../national_flag/hk.svg";
import vietnamFlag from "../../national_flag/vn.svg";
import thailandFlag from "../../national_flag/th.svg";
import philippinesFlag from "../../national_flag/ph.svg";
import singaporeFlag from "../../national_flag/sg.svg";

function formatNumber(value) {
  return Number(value).toLocaleString("ko-KR");
}

const COUNTRY_FLAGS = {
  158: taiwanFlag,
  392: japanFlag,
  156: chinaFlag,
  840: usaFlag,
  344: hongKongFlag,
  704: vietnamFlag,
  764: thailandFlag,
  608: philippinesFlag,
  702: singaporeFlag,
};

const RANK_IMAGES = [firstRank, secondRank, thirdRank];

function VisitorRankMedal({ rank }) {
  return <img className="dashboard-country-medal" src={RANK_IMAGES[rank - 1]} alt={`${rank}위`} width="80" height="28" />;
}

export default function DashboardSummary({ data }) {
  const topCountries = data.countries.slice(0, 3);
  return (
    <section className="dashboard-summary" aria-label="부산 관광 요약">
      <article className="dashboard-card dashboard-card--visitors">
        <svg className="dashboard-visitors-icon" viewBox="0 0 80 60" aria-hidden="true">
            <circle cx="40" cy="15" r="8" />
            <circle cx="18" cy="21" r="6" />
            <circle cx="62" cy="21" r="6" />
            <path d="M24 50v-8c0-9 7-16 16-16s16 7 16 16v8H24ZM5 49v-6c0-7 5-12 12-12 4 0 7 2 9 5M75 49v-6c0-7-5-12-12-12-4 0-7 2-9 5" />
            <path d="M12 49h12M56 49h12" />
        </svg>
        <div className="dashboard-visitors-value">
          <p className="dashboard-card__eyebrow">최근 1년간 누적 관광객 수</p>
          <strong className="dashboard-card__metric">
            {data.loading ? <DashboardSkeleton variant="metric" /> : data.annualVisitorTotal == null ? (
              "\uB370\uC774\uD130 \uC5C6\uC74C"
            ) : (
              <>
                {formatNumber(data.annualVisitorTotal)}
                <small>{"\uBA85"}</small>
              </>
            )}
          </strong>
        </div>
      </article>
      <article className="dashboard-card dashboard-card--countries">
        <p className="dashboard-card__eyebrow">누적 방문객 수 상위 3개국</p>
        {data.loading ? <DashboardSkeleton variant="countries" /> : topCountries.length ? (
          <ol className="dashboard-country-list">
            {topCountries.map((country, index) => (
              <li className={`dashboard-country-list__place dashboard-country-list__place--${index + 1}`} key={country.country_cd ?? country.country_nm}>
                <VisitorRankMedal rank={index + 1} />
                {COUNTRY_FLAGS[country.country_cd] && (
                  <img
                    className="dashboard-country-list__flag"
                    src={COUNTRY_FLAGS[country.country_cd]}
                    alt={`${country.country_nm} 국기`}
                  />
                )}
                <strong>{country.country_nm}</strong>
                <b>{formatNumber(country.tourist_cnt)}<small>명</small></b>
              </li>
            ))}
          </ol>
        ) : (
          <p className="dashboard-card__empty">표시할 데이터가 없습니다.</p>
        )}
      </article>
    </section>
  );
}
