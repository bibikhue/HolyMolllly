from fastapi import APIRouter

from controllers import weekly_events


router = APIRouter(tags=["주간 행사 알림"])
router.add_api_route(
    "/weekly-events/subscriptions", weekly_events.subscribe, methods=["POST"],
    summary="이메일별 주간 행사 알림 등록 및 설정 변경",
)
router.add_api_route(
    "/weekly-events/subscriptions", weekly_events.unsubscribe, methods=["DELETE"],
    summary="이메일별 주간 행사 알림 해지",
)
router.add_api_route(
    "/weekly-events/test-email", weekly_events.send_test, methods=["POST"],
    summary="입력한 이메일로 SMTP 테스트 메일 전송",
)
