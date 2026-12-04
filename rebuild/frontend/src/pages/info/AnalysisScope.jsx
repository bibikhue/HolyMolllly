import { useTranslation } from "react-i18next";
import "./AnalysisScope.css";

const countries = ["대만", "일본", "중국", "미국", "홍콩", "베트남", "태국", "필리핀", "싱가포르"];

const audiences = [
  {
    id: "policy",
    title: "부산시 관계자",
    purpose: "방문·소비 데이터와 AI 챗봇을 활용해 관광 정책, 행사 기획, 예산 배정의 의사결정을 지원합니다.",
    dimensions: ["지역 축제 기획", "예산 우선 배정", "업종별 맞춤 지원"],
    applications: ["방문·소비 특성을 고려한 지역 축제 기획", "구·군별 관광 수요에 따른 예산 배정 우선순위 검토", "업종별 소비 특성에 맞춘 지원 방안 검토"],
    expectedApplications: [
      { title: "관광 인프라 확충", description: "방문·소비 수요에 따른 확충 지역 검토" },
      { title: "관광객 분산", description: "지역·시기별 방문 집중 완화 방안 검토" },
      { title: "축제·행사 기획", description: "외지인·외국인, 성별·연령별 방문 특성 반영" },
      { title: "업종별 맞춤 지원", description: "국가·업종별 소비 수요에 맞춘 지원 검토" },
      { title: "예산 배정 우선순위", description: "구·군별 관광 수요·소비 규모 비교" },
    ],
    targets: [{ label: "관광 정책·행사 기획·소상공인 지원 업무를 담당하는 부산시 관계자" }],
  },
  {
    id: "owners",
    title: "소상공인",
    purpose: "외국인·외지인의 소비 수요를 파악해 가게 운영과 창업 준비에 활용할 수 있도록 지원합니다.",
    dimensions: ["소비 수요 파악", "가게 운영", "창업 준비"],
    applications: ["국가·지역·업종별 방문 및 소비 패턴 확인", "가게 운영과 창업을 위한 상권 수요 검토", "주변 행사 일정에 따른 영업 준비"],
    targets: [
      { label: "현재 가게를 운영 중인 소상공인" },
      { label: "가게 운영을 계획 중인 소상공인", children: ["외지인", "현지인"] },
    ],
  },
  {
    id: "visitors",
    title: "외국인 관광객",
    purpose: "한 달 살기와 체험형 관광 등 다양한 여행 수요에 맞는 정보를 편리하게 확인하고 활용할 수 있도록 지원합니다.",
    dimensions: ["한 달 살기", "체험형 관광", "여행 일정 계획"],
    applications: ["장기 체류에 필요한 숙박시설과 주변 교통 정보 확인", "관심사에 맞는 관광지·체험시설 탐색", "추천 코스를 활용한 여행 일정 계획"],
    targets: [{ label: "부산을 방문한 외국 국적자 중 입국 목적이 관광·상용인 자" }],
  },
];

function AnalysisScope() {
  const { t } = useTranslation();
  return (
    <article className="scope-page">
      <header className="scope-page__header">
        <h1>{t("분석 범위")}</h1>
        <p>{t("부산시 관계자, 소상공인, 외국인 관광객을 위한 자료와 활용 범위를 안내합니다.")}</p>
      </header>
      <div className="scope-page__content">
        {audiences.map(({ id, title, purpose, dimensions, applications, expectedApplications, targets }, index) => (
          <section className="scope-page__section" key={id} aria-labelledby={`scope-${id}`}>
            <div className="scope-page__section-heading">
              <span className="scope-page__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2 id={`scope-${id}`}>{t(title)}</h2>
            </div>
            <h3 className="scope-page__purpose-label">{t("개발 목적")}</h3>
            <p className="scope-page__definition">{t(purpose)}</p>
            <ul className="scope-page__tags" aria-label={t("주요 활용 분야")}>
              {dimensions.map((dimension) => <li key={dimension}>{t(dimension)}</li>)}
            </ul>
            <div className="scope-page__body">
            <dl className="scope-page__details">
              <div>
                <dt>{t("이용 대상")}</dt>
                <dd><ul className="scope-page__target-list">{targets.map(({ label, children }) => (
                  <li key={label}>
                    {t(label)}
                    {children && <ul className="scope-page__target-sublist">{children.map((child) => <li key={child}>{t(child)}</li>)}</ul>}
                  </li>
                ))}</ul></dd>
              </div>
              <div><dt>{t("주요 활용")}</dt><dd><ul className="scope-page__target-list">{applications.map((application) => <li key={application}>{t(application)}</li>)}</ul></dd></div>
              {id === "visitors" && <div><dt>{t("제외 대상")}</dt><dd>{t("교포, 유학, 연수 등 관광·상용 이외의 입국 목적")}</dd></div>}
            </dl>
            {expectedApplications && <div className="scope-page__additional">
              <h3>{t("기대 활용 방안")}</h3>
              <ul className="scope-page__target-list">{expectedApplications.map(({ title, description }) => <li key={title}><strong>{t(title)}</strong>: {t(description)}</li>)}</ul>
            </div>}
            {id === "visitors" && <>
              <div className="scope-page__country-scope">
                <h3>{t("국가")}</h3>
                <p>{t("주요 9개국과 기타 국적으로 구분합니다.")}</p>
                <ul className="scope-page__tags">
                  {countries.map((country) => <li key={country}>{t(country)}</li>)}
                  <li className="scope-page__other-country">{t("기타 국적")}</li>
                </ul>
              </div>
            </>}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

export default AnalysisScope;
