import FeatureGuide from "../../components/FeatureGuide";
import { PATHS } from "../../constants/paths";

function Admin() {
  return <FeatureGuide variant="policy" title="관광 정책 지원" description="국가별 방문과 소비 특성을 비교해 관광 정책의 방향을 살펴봅니다." items={[
    { title: "국가별 방문 및 소비", highlights: ["방문·소비 시각화", "패턴 분석", "AI 해석"], description: "국가별 방문·소비 패턴을 시각화하고 분석합니다.", to: PATHS.ADMIN_COUNTRIES, art: "/navi_gif/admins/국가방문소비.gif", artAspectRatio: "400 / 279" },
    { title: "국가별 특성 유형화", highlights: ["관광 특성 분류", "유사 구·군 비교"], description: "방문 계절과 성장률, 소비 특성을 바탕으로 국가별 유형과 유사한 구·군을 살펴봅니다.", to: `${PATHS.ADMIN_COUNTRIES}?metric=types`, art: "/navi_gif/admins/국가유형화.gif", artAspectRatio: "25 / 17" },
    { title: "분석 리포트", highlights: ["맞춤형 리포트", "보고서 출력"], description: "선택한 조건에 맞춘 관광 분석 리포트를 만들고 출력합니다.", to: PATHS.ADMIN_REPORT, art: "/navi_gif/admins/분석리포트V4.gif" },
    { title: "국가별 예상 관광객 수", highlights: ["국가별 방문 예상", "시뮬레이션"], description: "조건 변화에 따른 관광 수요를 시뮬레이션합니다.", to: PATHS.ADMIN_FORECAST, visual: "forecast" },
  ]} />;
}

export default Admin;
