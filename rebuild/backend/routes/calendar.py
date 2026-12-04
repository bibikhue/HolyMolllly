from fastapi import APIRouter

from controllers import calendar


router = APIRouter(tags=["통합 캘린더"])
router.add_api_route(
    "/calendar/events", calendar.get_month_events, methods=["GET"],
    summary="월간 MICE·축제·콘서트·해외 공휴일 일정 조회",
)
