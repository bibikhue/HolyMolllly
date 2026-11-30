from fastapi import Query

from controllers.errors import handle_service_error
from services import calendar


def get_month_events(
    year: int = Query(ge=2000, le=2100, description="연도"),
    month: int = Query(ge=1, le=12, description="월"),
):
    return handle_service_error(calendar.get_month_events, year, month)
