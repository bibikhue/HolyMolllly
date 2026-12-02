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

export default function DashboardSummary({ data }) {
  const topCountries = data.countries.slice(0, 3);
  return (
    <section className="dashboard-summary" aria-label="부산 관광 요약">
      <article className="dashboard-card dashboard-card--visitors">
        <p className="dashboard-card__eyebrow">최근 1년간 누적 관광객 수</p>
        <div className="dashboard-visitors-value">
          <svg
            className="dashboard-visitors-icon"
            viewBox="0 0 80 60"
            role="img"
            aria-label="Tourist group"
          >
            <circle cx="40" cy="15" r="8" />
            <circle cx="18" cy="21" r="6" />
            <circle cx="62" cy="21" r="6" />
            <path d="M24 50v-8c0-9 7-16 16-16s16 7 16 16v8H24ZM5 49v-6c0-7 5-12 12-12 4 0 7 2 9 5M75 49v-6c0-7-5-12-12-12-4 0-7 2-9 5" />
            <path d="M12 49h12M56 49h12" />
          </svg>
          <strong className="dashboard-card__metric">
            {data.annualVisitorTotal == null ? (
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
        {topCountries.length ? (
          <ol className="dashboard-country-list">
            {topCountries.map((country, index) => (
              <li key={country.country_cd ?? country.country_nm}>
                <span className="dashboard-country-list__rank">
                  {index + 1}위
                </span>
                {COUNTRY_FLAGS[country.country_cd] && (
                  <img
                    className="dashboard-country-list__flag"
                    src={COUNTRY_FLAGS[country.country_cd]}
                    alt={`${country.country_nm} 국기`}
                  />
                )}
                <strong>{country.country_nm}</strong>
                <b>{formatNumber(country.tourist_cnt)}명</b>
              </li>
            ))}
          </ol>
        ) : (
          <p className="dashboard-card__empty">표시할 데이터가 없습니다.</p>
        )}
      </article>
      <article className="dashboard-card dashboard-card--spend">
        <svg
          className="dashboard-spend-icon"
          viewBox="0 0 48 48"
          role="img"
          aria-label="카드 결제"
        >
          <rect x="5" y="10" width="38" height="28" rx="4" />
          <path d="M5 19h38M11 30h10" />
        </svg>
        <div className="dashboard-spend-content">
          <p className="dashboard-card__eyebrow">최근 월 카드 소비액</p>
          <strong className="dashboard-card__metric">
            {data.latestSalesTotal == null ? (
              "데이터 없음"
            ) : (
              <>
                {(data.latestSalesTotal / 100000000).toLocaleString("ko-KR", {
                  maximumFractionDigits: 1,
                })}
                <small>억원</small>
              </>
            )}
          </strong>
          <p className="dashboard-card__caption">
            기준월 {data.latestMonth || "확인 불가"}
          </p>
        </div>
      </article>
    </section>
  );
}
