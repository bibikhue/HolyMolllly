from fastapi import Body, Request, Response
from fastapi.responses import JSONResponse

from controllers.errors import handle_service_error
from services import reports


def month_options(request: Request, response: Response):
    if isinstance(request.state.user, JSONResponse):
        return request.state.user
    response.headers["Cache-Control"] = "no-store"
    return handle_service_error(reports.get_month_options)


def monthly_report(request: Request, response: Response, payload: dict = Body(...)):
    if isinstance(request.state.user, JSONResponse):
        return request.state.user
    response.headers["Cache-Control"] = "no-store"
    return handle_service_error(reports.generate_monthly_report, payload)


def monthly_report_docx(request: Request, payload: dict = Body(...)):
    if isinstance(request.state.user, JSONResponse):
        return request.state.user
    result = handle_service_error(reports.generate_monthly_report_docx, payload)
    if isinstance(result, JSONResponse):
        return result
    return Response(
        content=result["content"],
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        headers={"Content-Disposition": f'attachment; filename="{result["filename"]}"', "Cache-Control": "no-store"},
    )
