"""Generate national public holidays locally; no DB or external HTTP calls."""
from datetime import date
from functools import lru_cache

import holidays


COUNTRIES = {"US": "미국", "CN": "중국", "JP": "일본", "TW": "대만"}


def validate_country(country):
    if country is not None and country not in {"ALL", *COUNTRIES}:
        raise ValueError(400, "공휴일 국가를 올바르게 선택해 주세요.")
    return country


@lru_cache(maxsize=64)
def _year_holidays(country, year):
    calendar = holidays.country_holidays(country, years=year, observed=True,
                                         expand=False, language="en_US")
    return tuple(sorted(calendar.items()))


def get_holiday_events(start_date, end_date, country="ALL"):
    validate_country(country)
    if country is None:
        return []
    start, end = date.fromisoformat(str(start_date)), date.fromisoformat(str(end_date))
    if end < start:
        return []
    countries = list(COUNTRIES) if country == "ALL" else [country]
    events = {}
    for code in countries:
        # Adjacent years include observed New Year's holidays falling in December.
        for year in range(start.year - 1, end.year + 2):
            for day, name in _year_holidays(code, year):
                if not start <= day <= end:
                    continue
                key = (code, day)
                events[key] = {"event_id": f"holiday-{code}-{day}", "category": "holiday",
                    "event_type_nm": "공휴일", "event_nm": f"{COUNTRIES[code]} · {name}",
                    "start_date": day.isoformat(), "end_date": day.isoformat(),
                    "place_nm": None, "event_time": None, "holiday_country": code}
    return sorted(events.values(), key=lambda event: (event["start_date"], event["event_nm"]))
