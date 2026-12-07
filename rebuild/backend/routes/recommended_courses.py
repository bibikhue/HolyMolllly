from fastapi import APIRouter

from controllers import recommended_courses


router = APIRouter(tags=["여행객 추천 코스"])
router.add_api_route(
    "/visitors/recommended-courses/options",
    recommended_courses.get_options,
    methods=["GET"],
    summary="테마 코스 검색 필터 조회",
)
router.add_api_route(
    "/visitors/recommended-courses",
    recommended_courses.search,
    methods=["POST"],
    summary="구군·테마 메타데이터와 FAISS 기반 코스 검색",
)
router.add_api_route(
    "/visitors/recommended-courses/plan",
    recommended_courses.plan,
    methods=["POST"],
    summary="테마 코스와 지하철 시간표 기반 다일 일정 계산",
)

router.add_api_route(
    "/visitors/recommended-courses/details",
    recommended_courses.get_place_details,
    methods=["POST"],
    summary="벡터스토어 본문과 동일 장소 문서를 활용한 상세 정보 보완",
)
