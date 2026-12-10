import { useEffect, useState } from "react";
import { useAnalysisFilter } from "../../components/analysisFilters";
import { conditionKey, getConditionValues, updateConditionValues } from "./forecastConditions";
import { predictMarkets } from "./forecastPredict";
import { aggregateMarkets, withCityDistrict } from "./forecastAggregate";
import ForecastChart from "./ForecastChart";
import "./Forecast.css";

const COUNTRIES = [{ name: "일본", code: "392" }, { name: "대만", code: "158" }, { name: "중국", code: "156" }, { name: "미국", code: "840" }, { name: "전체 국가", code: "all" }];
const formatNumber = value => Math.round(value).toLocaleString("ko-KR");
const formatMonth = month => `${month.slice(0, 4)}년 ${Number(month.slice(5, 7))}월`;
const HIDDEN_CONTROLS = new Set(["mapped_weekend_days", "mapped_capacity_days_log"]);
async function loadJson(url, signal) {
  const response = await fetch(url, { signal, cache: "no-store" });
  if (!response.ok) throw new Error("예측 데이터를 불러오지 못했습니다.");
  return response.json();
}

export default function AdminForecast() {
  const [country, setCountry] = useAnalysisFilter("country");
  const [districtFilter, setDistrict] = useAnalysisFilter("district");
  const [combined, setCombined] = useState(false);
  const [allDistricts, setAllDistricts] = useState(false);
  const [config, setConfig] = useState(null);
  const [bundle, setBundle] = useState(null);
  const [error, setError] = useState(null);
  const [conditionEdits, setConditionEdits] = useState({});
  const viewConfig = withCityDistrict(config);
  const district = allDistricts ? "all" : config?.districts[districtFilter] ? districtFilter : "26350";
  const selectDistrict = value => { setAllDistricts(value === "all"); if (value !== "all") setDistrict(value); };
  const origin = config?.origin_month ?? "";
  const selected = combined ? COUNTRIES[4] : COUNTRIES.find(item => item.code === country) ?? COUNTRIES[0];
  const selectCountry = item => { setCombined(item.code === "all"); if (item.code !== "all") setCountry(item.code); };
  const conditions = getConditionValues(viewConfig, district, origin, conditionEdits);
  const baselineConditions = viewConfig?.districts[district]?.months[origin];
  const activeBundle = bundle?.district_code === district && bundle.origin_month === origin ? bundle : null;
  const markets = activeBundle && conditions ? district === "all" ? aggregateMarkets(activeBundle.districts, config, conditions) : predictMarkets(activeBundle, conditions, config.controls) : null;
  const market = markets?.[selected.code];
  const districtName = viewConfig?.districts[district]?.name ?? "";
  const errorText = error && (!error.district || error.district === district) ? error.message : "";

  useEffect(() => {
    const controller = new AbortController();
    loadJson("/data/forecast/config.json", controller.signal)
      .then(data => {
        if (!data.origin_month || !Array.isArray(data.controls) || data.controls.filter(control => control.inference !== false).length !== 7 || !data.districts) throw new Error("예측 기준 자료를 확인해 주세요.");
        if (!controller.signal.aborted) setConfig(data);
      })
      .catch(cause => { if (!controller.signal.aborted) setError({ message: cause.message }); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!config) return;
    const controller = new AbortController();
    const codes = district === "all" ? Object.keys(config.districts) : [district];
    Promise.all(codes.map(code => loadJson(config.districts[code].asset, controller.signal).then(data => {
      if (data.origin_month !== config.origin_month || data.district_code !== code || !COUNTRIES.every(item => data.countries?.[item.code]?.forecasts?.length === 3)) throw new Error("모델과 예측 기준이 일치하지 않습니다.");
      return data;
    })))
      .then(results => {
        const data = district === "all" ? { district_code: "all", origin_month: config.origin_month, districts: results } : results[0];
        if (!controller.signal.aborted) { setBundle(data); setError(null); }
      })
      .catch(cause => { if (!controller.signal.aborted) setError({ district, message: cause.message }); });
    return () => controller.abort();
  }, [config, district]);

  const editCondition = (field, value) => setConditionEdits(previous => {
    const values = getConditionValues(viewConfig, district, origin, previous);
    if (!values) return previous;
    return { ...previous, [conditionKey(district, origin)]: updateConditionValues(values, field, value) };
  });
  const resetConditions = () => setConditionEdits(previous => {
    const next = { ...previous };
    delete next[conditionKey(district, origin)];
    return next;
  });

  return <article className="forecast-page">
    <header className="forecast-page__heading"><div><span>관광 정책 지원</span><h1>관광객 수 예측 시뮬레이션</h1></div></header>
    <div className="forecast-page__layout">
      <aside className="forecast-conditions" aria-label="예측 조건">
        <section className="forecast-conditions__scope">
          <h2>예측 기준</h2>
          <label>국가<select value={selected.code} onChange={event => selectCountry(COUNTRIES.find(item => item.code === event.target.value))}>{COUNTRIES.map(item => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
          <label>구군<select value={config ? district : ""} onChange={event => selectDistrict(event.target.value)} disabled={!config}>
            {config ? <><option value="all">전체</option>{Object.entries(config.districts).map(([code, item]) => <option key={code} value={code}>{item.name}</option>)}</> : <option value="">불러오는 중…</option>}
          </select></label>
        </section>
        <section className="forecast-conditions__adjust">
          <div className="forecast-conditions__title"><h2>조절 조건</h2><button type="button" onClick={resetConditions} disabled={!conditions}>초기화</button></div>
          {conditions && config.controls.filter(control => control.inference !== false && !HIDDEN_CONTROLS.has(control.key)).map(control => {
            const value = conditions[control.key], baseline = baselineConditions[control.key];
            const difference = value - baseline;
            const maximum = Math.max(10, value, baseline, viewConfig.districts[district].observed_maxima[control.key] ?? 0);
            return <div className="forecast-condition" key={control.key}>
              <label htmlFor={`forecast-condition-${control.key}`}><span>{control.label}</span><span className="forecast-condition__value">
                <input id={`forecast-condition-${control.key}`} type="number" min="0" step="1" value={value} onChange={event => editCondition(control.key, event.target.value)} /><small>{control.unit}</small>
              </span></label>
              <input type="range" aria-label={`${control.label} 조절`} min="0" max={maximum} step="1" value={value} onChange={event => editCondition(control.key, event.target.value)} />
              <div className="forecast-condition__scale"><span>기준 {formatNumber(baseline)} {control.unit}</span><output>{difference > 0 ? "+" : ""}{formatNumber(difference)} {control.unit}</output></div>
            </div>;
          })}
        </section>
      </aside>
      <div className="forecast-results">
        {errorText && <p role="alert" className="forecast-results__error">{errorText}</p>}
        {!markets && !errorText && <p role="status">예측 모델을 불러오는 중…</p>}
        <section className="forecast-comparison" aria-labelledby="forecast-comparison-title">
          <div className="forecast-comparison__heading"><h2 id="forecast-comparison-title">{selected.name} · {districtName} 관광객 수 추이 및 예측</h2>
            <div className="forecast-comparison__legend"><span className="forecast-legend__actual"><i />실제</span><span><i />기준 예측</span><span><i />조건 변경 후</span></div>
          </div>
          {market && <ForecastChart market={market} title={`${selected.name} · ${districtName} 관광객 수`} origin={origin} />}
        </section>
        <section className="forecast-importance" aria-labelledby="forecast-importance-title">
          <div className="forecast-importance__heading"><h2 id="forecast-importance-title" title={allDistricts ? "구군별 모델 중요도를 해당 국가·예측월의 기준 예측 방문객 수로 가중평균합니다." : undefined}>예측 변수 중요도 TOP 5{allDistricts ? " · 구군 모델 종합" : ""}</h2></div>
          <div className="forecast-importance__cards">
            {market?.forecasts.map(row => <article className="forecast-importance__card" key={row.horizon}>
              <header><h3>{row.horizon}개월 후</h3><span>{formatMonth(row.month)}</span></header>
              {row.importance?.length ? <ol>{row.importance.slice(0, 5).map((item, index) => <li key={item.feature}>
                <div className="forecast-importance__label"><span className="forecast-importance__rank">{index + 1}</span><span>{item.label}</span><strong>{(item.importance * 100).toFixed(1)}<small>%</small></strong></div>
                <div className="forecast-importance__track" aria-hidden="true"><span style={{ width: `${item.importance * 100}%` }} /></div>
              </li>)}</ol> : <p>변수 중요도 자료가 없습니다.</p>}
            </article>)}
          </div>
        </section>
      </div>
    </div>
  </article>;
}
