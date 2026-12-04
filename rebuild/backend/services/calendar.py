import calendar
from datetime import date

from repositories import calendar as calendar_repository
from services.public_holidays import get_holiday_events, validate_country


def get_month_events(year: int, month: int, holiday_country=None):
    validate_country(holiday_country)
    last_day = calendar.monthrange(year, month)[1]
    start_date = date(year, month, 1).isoformat()
    end_date = date(year, month, last_day).isoformat()
    return {
        "year": year,
        "month": month,
        "events": sorted(calendar_repository.get_events(start_date, end_date)
            + get_holiday_events(start_date, end_date, holiday_country),
            key=lambda event: (event["start_date"], event["event_nm"])),
    }
