// Verified against the running rebuild DB on 2026-12-03 with COUNT, MIN and MAX.
// Periods describe stored records, not the providers' full publication coverage.
// Usage was checked against backend/repositories and the frontend API callers.
const datalab = "한국관광 데이터랩";
// Source attribution updated from the user's collection reference table.
const publicData = "공공데이터포털 오픈 API";

// Provider definitions were cross-checked on 2026-12-04. These describe the
// interpretation limits of the stored data; they do not change its values.
export const sourceCaveats = {
  "부산 구·군별·국가별 외국인 방문객 수": "이동통신 기반 일자별 순방문자 수로, 같은 사람이 이틀 방문하면 2명으로 집계될 수 있습니다. 구·군 합계는 중복 없는 부산 전체 인원이 아닙니다. 로밍 기반 외국인 기준은 2024년 12월 변경되어, 수집본의 소급 적용 여부 확인이 필요합니다.",
  "부산 구·군별·국가별 관광소비 금액": "신용카드 기반 소비 지표로 현금 등을 포함한 전체 여행 지출액과 다릅니다. 현재 화면은 원 단위로 처리하며, 수집본의 원천 단위·카드사 범위는 확인 필요입니다. 방문자와 소비의 집계 대상이 달라 나눈 값을 실제 개인별 지출로 해석할 수 없습니다.",
  "외국인 국가·구·군·세부업종별 간편결제 관광소비 금액": "-",
  "구·군별 성별·연령대별 방문자 수": "-",
  "언어권별 관심 관광 콘텐츠 방문자 수": "관광 콘텐츠 이용 지표이며 실제 관광지 입장객 수가 아닙니다. 콘텐츠 언어권은 이용자의 국적을 의미하지 않습니다.",
  "관광지·맛집 위치 정보, 호텔·기타숙박, 부산명소": "-",
  "부산 체험형 관광시설·관광안내소 위치 및 안내 정보": "-",
  "버스정류소명·위도·경도": "-",
  "부산 MICE 행사 일정": "-",
  "부산 축제 일정": "-",
  "부산 콘서트 일정": "-",
  "도보여행·이색여행 코스 검색 자료": "-",
  "도시철도 노선·역 위치": "-",
  "부산 버스 노선·정류소·배차간격": "공공 API 데이터를 동기화해 시내·마을버스 경로를 계산합니다. 운행·대기시간은 배차간격과 거리 기반 추정치로 실시간 도착정보는 반영하지 않습니다.",
  "도시철도 열차 시간표": "저장된 도시철도 시간표로 계산하며 실시간 지연은 반영하지 않습니다. 버스 노선 데이터가 준비되면 버스·지하철 혼합 경로도 비교합니다. 역까지의 이동·환승 시간은 설정값에 따른 추정치이며 저장된 시간표의 원본 데이터 기준일은 2026-07-22입니다.",
};

export const definitionReferences = [
  { title: "데이터랩 국가별 방한현황 · 방문자·신용카드·간편결제 설명", url: "https://datalabmail.visitkorea.or.kr/datalab/portal/nat/getNatFocTourAna.do" },
  { title: "외국인 이동통신 데이터 기준 변경 안내 (2024.12.27)", url: "https://datalab.visitkorea.or.kr/site/portal/ex/bbs/View.do?bcIdx=308494&cbIdx=1135&pageIndex=1" },
];

export const sourceGroups = [
  {
    id: "connected",
    title: "활용된 자료",
    rows: [
      // tourist_counts: 30,958 rows; country_tourism_spending: 39,980 rows.
      [datalab, "부산 구·군별·국가별 외국인 방문객 수", "2020.01~2026.08", "홈, 국가별 방문 및 소비, 방문 및 소비 패턴 분석", "DB 연결"],
      [datalab, "부산 구·군별·국가별 관광소비 금액", "2018.01~2026.08", "국가별 방문 및 소비, 방문 및 소비 패턴 분석", "DB 연결"],
      // foreign_epay_spending: 304,874 rows. Column comment specifies 천원.
      [datalab, "외국인 국가·구·군·세부업종별 간편결제 관광소비 금액", "2018.01~2026.08", "홈, 국가별 방문 및 소비, 방문 및 소비 패턴 분석", "DB 연결"],
      // visitor_demographics: 26,624 rows; tourism_interest_counts: 95,645 rows.
      [datalab, "구·군별 성별·연령대별 방문자 수", "2018.01~2026.08", "국가별 방문 및 소비, 방문 및 소비 패턴 분석", "DB 연결"],
      [datalab, "언어권별 관심 관광 콘텐츠 방문자 수", "2018.11~2026.07", "방문 및 소비 패턴 분석", "DB 연결"],
      // tourism_places combines Data Lab POIs with busan_attractions.csv.
      // No snapshot date or provider metadata exists for the added CSV.
      [datalab, "관광지·맛집 위치 정보, 호텔·기타숙박, 부산명소", "-", "교통이 편리한 숙박시설, 관광지 및 체험형 시설, 추천 코스", "DB 연결 · 추가 CSV 제공기관 확인 필요"],
      // busan_marine_experiences: 141; busan_tourist_info: 26; bus_stops: 8,803.
      [publicData, "부산 체험형 관광시설·관광안내소 위치 및 안내 정보", "-", "관광지 및 체험형 시설", "DB 연결"],
      [publicData, "버스정류소명·위도·경도", "-", "교통이 편리한 숙박시설, 관광지 및 체험형 시설", "DB 연결"],
      // Maps use v6; Subway.jsx and transit_itinerary.py use v7, including timetables.
      ["국가교통DB", "도시철도 노선·역 위치", "-", "숙박·관광 지도, 추천 코스 일정 계산", "저장 파일 사용"],
      [publicData, "부산 버스 노선·정류소·배차간격", "-", "추천 코스 일정 계산", "공공 API 동기화 · 버스 시각은 추정"],
      [publicData, "도시철도 열차 시간표", "-", "추천 코스 일정 계산", "저장 파일 사용 · 실시간 운행 정보 아님"],
      // mice_events classified exactly as repositories/calendar.py does.
      // MICE: 6,582 unique events; festivals: 27; concerts: 1,205.
      [publicData, "부산 MICE 행사 일정", "2023.01~2026.12", "통합 캘린더, 주간 행사 알림", "저장된 일정 조회"],
      [publicData, "부산 축제 일정", "2024.07~2026.10", "통합 캘린더, 주간 행사 알림", "저장된 일정 조회"],
      [publicData, "부산 콘서트 일정", "2017.02~2026.10", "통합 캘린더, 주간 행사 알림", "저장된 일정 조회"],
      // backend/vectorstore/manifest.json: version 2, documents 253.
      [publicData, "도보여행·이색여행 코스 검색 자료", "-", "추천 코스", "검색 인덱스 보관 · 253개 문서"],
    ],
  },
];

