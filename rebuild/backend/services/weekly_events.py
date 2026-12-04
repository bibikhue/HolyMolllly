import logging
import re
from datetime import date, datetime, time, timedelta, timezone
from threading import Event, Thread

from services.weekly_events_mail import send_email, validate_email
from services.public_holidays import COUNTRIES, get_holiday_events, validate_country


# Korea uses UTC+09:00; this also works in slim containers without OS tzdata.
SEOUL = timezone(timedelta(hours=9), "Asia/Seoul")
CATEGORIES = {"mice": "MICE 행사", "festival": "축제", "concert": "콘서트", "holiday": "공휴일"}
logger = logging.getLogger(__name__)


def _repository():
    from repositories import weekly_events
    return weekly_events


def validate_settings(settings):
    email = validate_email(settings["email"]).lower()
    try:
        start = date.fromisoformat(settings["start_date"])
        end = date.fromisoformat(settings["end_date"]) if settings.get("end_date") else None
    except (ValueError, TypeError):
        raise ValueError(400, "알림 기간을 올바르게 선택해 주세요.") from None
    if end and end < start:
        raise ValueError(400, "종료일은 시작일 이후로 선택해 주세요.")
    if end and end < datetime.now(SEOUL).date():
        raise ValueError(400, "알림 종료일은 오늘 이후로 선택해 주세요.")
    categories = settings["categories"]
    holiday_country = validate_country(settings.get("holiday_country"))
    weekdays = settings["weekdays"]
    if (not categories and holiday_country is None) or any(item not in CATEGORIES or item == "holiday" for item in categories):
        raise ValueError(400, "행사 유형을 하나 이상 선택해 주세요.")
    if not weekdays or any(type(day) is not int or not 0 <= day <= 6 for day in weekdays):
        raise ValueError(400, "발송 요일을 하나 이상 선택해 주세요.")
    if not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", settings["send_time"]):
        raise ValueError(400, "발송 시간을 올바르게 선택해 주세요.")
    return {"email": email, "start_date": start, "end_date": end,
            "categories": sorted(set(categories)), "weekdays": sorted(set(weekdays)),
            "holiday_country": holiday_country,
            "send_time": settings["send_time"]}


def _save(operation, *args):
    from sqlalchemy.exc import SQLAlchemyError
    try:
        operation(*args)
    except SQLAlchemyError:
        logger.error("Weekly event subscription database operation failed")
        raise ValueError(503, "알림 설정을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.") from None


def subscribe(settings):
    validated = validate_settings(settings)
    _save(_repository().subscribe, validated)
    return {"message": "알림을 등록했습니다. 같은 이메일의 기존 설정은 새 설정으로 변경됩니다."}


def unsubscribe(email):
    _save(_repository().unsubscribe, validate_email(email).lower())
    return {"message": "해당 이메일의 알림을 해지했습니다."}


def is_due(subscription, now):
    now = now.astimezone(SEOUL)
    today = now.date()
    if today < subscription["start_date"] or (subscription["end_date"] and today > subscription["end_date"]):
        return False
    if now.weekday() not in subscription["weekdays"]:
        return False
    scheduled = datetime.combine(today, time.fromisoformat(subscription["send_time"]), SEOUL)
    registered = subscription["registered_at"].replace(tzinfo=timezone.utc)
    # Registration after today's selected time starts at the next selected weekday.
    return registered <= scheduled <= now


def compose_digest(subscription, today, events):
    end = min(today + timedelta(days=6), subscription["end_date"] or date.max)
    country = subscription.get("holiday_country")
    selected = [event for event in events if event["category"] in subscription["categories"]
                or (event["category"] == "holiday" and country is not None
                    and (country == "ALL" or event.get("holiday_country") == country))]
    lines = ["부산 관광 나침반 주간 행사 일정", f"대상 기간: {today} ~ {end} (한국 시간)", ""]
    if country:
        label = "미국·중국·일본·대만 전체" if country == "ALL" else COUNTRIES[country]
        lines.extend([f"공휴일 국가: {label}", ""])
    if not selected:
        lines.append("선택한 행사 유형에 해당하는 일정이 없습니다.")
    for event in selected:
        lines.extend([f"[{CATEGORIES[event['category']]}] {event['event_nm']}",
                      f"기간: {event['start_date']} ~ {event['end_date']}"])
        if event.get("event_time"):
            lines.append(f"시간: {event['event_time']}")
        if event.get("place_nm"):
            lines.append(f"장소: {event['place_nm']}")
        lines.append("")
    lines.extend(["일정은 주최 측 사정에 따라 변경될 수 있습니다.",
                  "설정 변경·해지: 사이트의 주간 행사 일정 알림 화면에서 수신 이메일을 입력해 주세요."])
    return "\n".join(lines)


def _get_events(start, end):
    from repositories.calendar import get_events
    return get_events(start, end)


def deliver_due(now=None):
    now = (now or datetime.now(SEOUL)).astimezone(SEOUL)
    today = now.date()
    repository = _repository()
    for subscription in repository.get_active(today):
        if not is_due(subscription, now):
            continue
        token = repository.claim(subscription, today)
        if not token:
            continue
        try:
            end = min(today + timedelta(days=6), subscription["end_date"] or date.max)
            events = _get_events(today.isoformat(), end.isoformat())
            events += get_holiday_events(today, end, subscription.get("holiday_country"))
            events.sort(key=lambda event: (event["start_date"], event["event_nm"]))
            send_email(subscription["email"], f"[부산 관광 나침반] 주간 행사 일정 ({today})",
                       compose_digest(subscription, today, events))
        except Exception:
            # Avoid putting SMTP responses, passwords or recipient addresses in logs.
            logger.error("Weekly event delivery failed (subscription id=%s)", subscription["id"])
            repository.finish(subscription["id"], today, token, False)
        else:
            repository.finish(subscription["id"], today, token, True)


def start_scheduler():
    stopped = Event()

    def run():
        initialized = False
        while not stopped.is_set():
            try:
                if not initialized:
                    _repository().ensure_tables()
                    initialized = True
                deliver_due()
            except Exception:
                logger.error("Weekly event scheduler database connection failed")
            stopped.wait(20)

    worker = Thread(target=run, name="weekly-events-mail", daemon=True)
    worker.start()
    return stopped, worker
