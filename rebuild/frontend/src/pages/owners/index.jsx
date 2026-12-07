import FeatureGuide from "../../components/FeatureGuide";
import { PATHS } from "../../constants/paths";

function Owners() {
  return <FeatureGuide variant="owners" title="상권 분석 지원" description="지역별 방문객과 소비 흐름을 살펴 상권 운영에 필요한 정보를 확인합니다." items={[
    { title: "방문 및 소비 패턴 분석", highlights: ["방문자 특성", "업종별 소비", "상권 수요 파악"], description: "구·군별 방문 규모와 연령·성별 구성, 국가·업종별 소비 흐름을 함께 비교합니다.", to: PATHS.OWNERS_PATTERNS, art: "/navi_gif/owners/03_상권분석지원_방문_및_소비.gif" },
    { title: "주간 행사 알림", highlights: ["행사 일정", "이메일 알림"], description: "관심 있는 부산 행사 소식을 원하는 요일에 이메일로 받아봅니다.", to: PATHS.OWNERS_WEEKLY_EVENTS, art: "/navi_gif/owners/04_상권분석지원_주간행사.gif" },
  ]} />;
}

export default Owners;
