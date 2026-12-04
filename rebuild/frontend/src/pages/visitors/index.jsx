import FeatureGuide from "../../components/FeatureGuide";
import { PATHS } from "../../constants/paths";

function Visitors() {
  return <FeatureGuide variant="visitors" title="관광 안내" description="부산의 교통과 관광 정보를 살펴 여행을 준비합니다." items={[
    { title: "교통이 편리한 숙박시설", description: "지하철역과 가까운 숙박시설을 지도에서 확인합니다.", to: PATHS.VISITORS_STAYS, art: "/navi_gif/visiters/교통숙박시설.gif" },
    { title: "관광지 및 체험형 시설", description: "부산의 관광지와 체험시설 위치를 지도에서 확인합니다.", to: PATHS.VISITORS_ATTRACTIONS, art: "/navi_gif/visiters/관광지및체험시설.gif", artAspectRatio: "400 / 285" },
    { title: "부산 테마 코스 찾기", description: "여행 테마와 구군을 골라 부산 코스를 찾아봅니다.", to: PATHS.VISITORS_THEME_COURSES, art: "/navi_gif/visiters/추천코스.gif", artAspectRatio: "200 / 169" },
    { title: "대중교통으로 일정 짜기", description: "출발지와 방문 장소, 시간을 넣어 일정을 짭니다.", to: PATHS.VISITORS_TRANSIT_PLANNER, art: "/navi_gif/visiters/추천코스.gif", artAspectRatio: "200 / 169" },
  ]} />;
}

export default Visitors;
