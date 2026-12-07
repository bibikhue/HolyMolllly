from fastapi import APIRouter, Depends

from controllers import auth, reports


router = APIRouter(tags=["분석 리포트"])
router.add_api_route("/reports/monthly/options", reports.month_options, methods=["GET"], dependencies=[Depends(auth.require_admin)], summary="월간 리포트 조회 가능 기간")
router.add_api_route("/reports/monthly", reports.monthly_report, methods=["POST"], dependencies=[Depends(auth.require_admin)], summary="월간 정책 검토 리포트 생성")
router.add_api_route("/reports/monthly/docx", reports.monthly_report_docx, methods=["POST"], dependencies=[Depends(auth.require_admin)])
