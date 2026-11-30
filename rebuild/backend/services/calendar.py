import calendar
from datetime import date

from repositories import calendar as calendar_repository


def get_month_events(year: int, month: int):
    last_day = calendar.monthrange(year, month)[1]
    start_date = date(year, month, 1).isoformat()
    end_date = date(year, month, last_day).isoformat()
    return {
        "year": year,
        "month": month,
        "events": calendar_repository.get_events(start_date, end_date),
    }
