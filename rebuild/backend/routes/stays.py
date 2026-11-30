from fastapi import APIRouter

from controllers import stays


router = APIRouter(tags=["숙박시설"])
router.add_api_route(
    "/visitors/stays", stays.get_accommodations, methods=["GET"],
    summary="부산 숙박시설 위치 조회",
    description="tourism_places에 저장된 호텔과 기타 숙박시설의 좌표와 기본 정보를 반환합니다.",
)
router.add_api_route(
    "/visitors/map/attractions", stays.get_tourist_attractions, methods=["GET"],
    summary="부산 관광지 위치 조회",
    description="tourism_places의 부산명소 분류에 저장된 관광지 좌표를 반환합니다.",
)
router.add_api_route(
    "/visitors/map/experiences", stays.get_experiential_attractions, methods=["GET"],
    summary="부산 체험형 관광지 위치 조회",
    description="busan_marine_experiences 테이블에 저장된 체험형 관광지 좌표를 반환합니다.",
)
router.add_api_route(
    "/visitors/map/tourist-information-centers", stays.get_tourist_information_centers, methods=["GET"],
    summary="부산 관광 안내소 위치 조회",
    description="busan_tourist_info 테이블의 관광 안내소 좌표와 기본 정보를 반환합니다.",
)
router.add_api_route(
    "/visitors/bus-stops", stays.get_bus_stops, methods=["GET"],
    summary="부산 버스 정류장 위치 조회",
    description="bus_stops 테이블의 정류장 이름과 좌표를 반환합니다.",
)
