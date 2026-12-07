"""Metadata-filtered, grounded itinerary recommendations with optional NL2SQL context."""

import json
import os
import re
from datetime import date

from repositories import theme_course_store
from repositories.course_selection import course_place_names
from repositories.place_enrichment import detail_value_present, normalize_place_name
from services import transit_itinerary


ANALYTICS_TERMS = re.compile(
    r"통계|데이터|수치|방문|관광객|외국인|내국인|몇\s*명|몇\s*건|얼마나|"
    r"증가|감소|추이|추세|비교|비율|비중|소비|지출|인기|선호|핫플|"
    r"많이\s*(?:가|찾|방문)|가장|최고|최다|최소|순위|지역별|월별|국가별|연령별|"
    r"trend|statistic|data|visit|tourist|foreigner|compare|popular|preferred|ranking|most|spending",
    re.IGNORECASE,
)

SEASONAL_KEYWORDS = {
    "spring": ("봄", "벚꽃", "봄꽃", "매화", "유채꽃", "진달래", "철쭉", "튤립", "꽃놀이"),
    "summer": ("여름", "해수욕장", "물놀이", "서핑", "해양레저", "수상레저", "워터파크", "계곡"),
    "autumn": ("가을", "단풍", "억새", "갈대", "코스모스", "핑크뮬리", "국화"),
    "winter": ("겨울", "눈꽃", "눈썰매", "얼음", "빙어", "크리스마스", "온천"),
}


def _season_for_date(value: str) -> str | None:
    try:
        month = date.fromisoformat(value).month
    except (TypeError, ValueError):
        return None
    if 3 <= month <= 5:
        return "spring"
    if 6 <= month <= 8:
        return "summer"
    if 9 <= month <= 11:
        return "autumn"
    return "winter"


def _seasonal_signal(candidate: dict, season: str | None) -> int:
    """Return 1 for matching seasonal clues, -1 for conflicting clues, else 0."""
    if not season:
        return 0
    text = " ".join(
        str(candidate.get(field) or "")
        for field in ("name", "title", "theme", "description", "address")
    ).casefold()
    signals = {
        item_season
        for item_season, keywords in SEASONAL_KEYWORDS.items()
        if any(keyword.casefold() in text for keyword in keywords)
    }
    if signals - {season}:
        return -1
    return 1 if season in signals else 0


def get_options():
    return theme_course_store.get_filter_options()


def get_place_details(place_names: list[str]) -> dict:
    matches = theme_course_store.find_place_details(place_names)
    return {"places": [{"name": name, **matches.get(normalize_place_name(name), {})} for name in place_names]}


def _normalize_place(value: str) -> str:
    return normalize_place_name(value)


def _enrich_course_locations(courses: list[dict]) -> list[dict]:
    try:
        indexed_details = theme_course_store.find_place_details([course.get("title", "") for course in courses])
    except Exception:
        indexed_details = {}
    for course in courses:
        detail = indexed_details.get(_normalize_place(course.get("title", "")), {})
        for field in ("address", "homepage", "usage_day", "holiday", "operating_hours", "usage_amount", "transit", "image", "latitude", "longitude"):
            if not detail_value_present(course.get(field)) and detail_value_present(detail.get(field)):
                course[field] = detail[field]
        course["detail_sources"] = detail.get("detail_sources", {})
    needs_fallback = any(
        not course.get("address") or course.get("latitude") is None or course.get("longitude") is None
        for course in courses
    )
    attractions = []
    if needs_fallback:
        try:
            from repositories.stays import get_tourist_attractions

            attractions = get_tourist_attractions()
        except Exception:
            # Theme CSV locations remain usable when the tourism-place DB is unavailable.
            attractions = []

    for course in courses:
        has_theme_location = bool(course.get("address") or (
            course.get("latitude") is not None and course.get("longitude") is not None
        ))
        course["location_source"] = "theme_course" if has_theme_location else "unavailable"
        if course.get("address") and course.get("latitude") is not None and course.get("longitude") is not None:
            continue
        targets = [course.get("title", ""), course.get("headline", ""), course.get("subtitle", "")]
        targets.extend(re.split(r"[,，、→>+/|\n]+", course.get("places", "")))
        normalized_targets = {_normalize_place(value) for value in targets if len(_normalize_place(value)) >= 3}
        match = next((place for place in attractions if _normalize_place(place.get("name", "")) in normalized_targets), None)
        if not match:
            continue
        if not course.get("address"):
            course["address"] = match.get("address", "")
        if course.get("latitude") is None:
            course["latitude"] = match.get("latitude")
        if course.get("longitude") is None:
            course["longitude"] = match.get("longitude")
        course["location_source"] = "tourism_list"
    return courses


def _nearest_station(place: dict) -> dict | None:
    if place.get("latitude") is None or place.get("longitude") is None:
        return None
    stations, _, _ = transit_itinerary._network()
    nearest = transit_itinerary._nearest_stations(place, stations, count=1)
    if not nearest:
        return None
    station, distance = nearest[0]
    return {
        "name": station["name"],
        "line_id": station["line_id"],
        "distance_m": round(distance),
    }


def _enrich_course_places(courses: list[dict]) -> list[dict]:
    for course in courses:
        ordered_names = course_place_names(course.get("places", ""), course.get("title", "장소"))

        try:
            theme_details = theme_course_store.find_place_details(ordered_names)
        except Exception:
            theme_details = {}
        normalized_names = {_normalize_place(name) for name in ordered_names}
        attractions = []
        if any(not theme_details.get(name, {}).get("address") or theme_details.get(name, {}).get("latitude") is None or theme_details.get(name, {}).get("longitude") is None for name in normalized_names):
            try:
                from repositories.stays import get_tourist_attractions

                attractions = get_tourist_attractions()
            except Exception:
                attractions = []

        place_items = []
        for name in ordered_names:
            detail = theme_details.get(_normalize_place(name), {})
            attraction = next(
                (place for place in attractions if _normalize_place(place.get("name", "")) == _normalize_place(name)),
                None,
            )
            place = {
                "name": name,
                "image": detail.get("image") or (course.get("image", "") if len(ordered_names) == 1 else ""),
                "image_source": "place" if detail.get("image") else "course" if len(ordered_names) == 1 and course.get("image") else "",
                "fallback_image": "",
                "address": detail.get("address", "") or (attraction or {}).get("address", ""),
                "transit": detail.get("transit", ""),
                "usage_day": detail.get("usage_day", ""),
                "operating_hours": detail.get("operating_hours", ""),
                "holiday": detail.get("holiday", ""),
                "usage_amount": detail.get("usage_amount", ""),
                "homepage": detail.get("homepage", ""),
                "detail_sources": detail.get("detail_sources", {}),
                "latitude": detail.get("latitude") or (attraction or {}).get("latitude"),
                "longitude": detail.get("longitude") or (attraction or {}).get("longitude"),
            }
            place["nearest_station"] = _nearest_station(place)
            place_items.append(place)
        course["place_items"] = place_items
    return courses


def plan_itinerary(days: list[dict], walk_bands: list[dict]) -> dict:
    itinerary = transit_itinerary.plan_days(days, walk_bands)
    existing_locations = []
    for original_day, result_day in zip(days, itinerary["days"]):
        submitted_locations = [original_day["start"], *original_day.get("stops", []), original_day["end"]]
        existing_locations.extend(
            {**submitted, **resolved}
            for submitted, resolved in zip(submitted_locations, result_day["resolved_locations"])
        )
    for original_day, result_day in zip(days, itinerary["days"]):
        if not result_day["on_time"] or result_day["free_minutes"] <= 0:
            result_day["recommendations"] = []
            continue
        recommendations = _recommend_stops(
            original_day,
            result_day,
            result_day["free_minutes"],
            result_day["resolved_locations"][-1],
            walk_bands,
            existing_locations,
        )
        result_day["recommendations"] = recommendations["items"]
        result_day["recommendation_source"] = recommendations["source"]
    return itinerary


def _filter_feasible_stops(
    day: dict,
    result_day: dict,
    candidates: list[dict],
    resolved_end: dict,
    walk_bands: list[dict],
    existing_locations: list[dict],
) -> list[dict]:
    season = _season_for_date(day.get("date", ""))
    if season:
        candidates = [
            candidate
            for candidate in candidates
            if _seasonal_signal(candidate, season) >= 0
        ]
        candidates = sorted(
            candidates,
            key=lambda candidate: _seasonal_signal(candidate, season) != 1,
        )

    start_minute = transit_itinerary._minutes(day["start_time"])
    deadline = transit_itinerary._minutes(day["arrival_by"])
    if start_minute is None or deadline is None:
        return []
    if deadline < start_minute:
        deadline += 1440

    stops = day.get("stops", [])
    if stops:
        origin = result_day["resolved_locations"][-2]
        current_minute = result_day["segments"][-2]["arrival_minute"] + int(stops[-1].get("visit_minutes", 0))
    else:
        origin = result_day["resolved_locations"][0]
        current_minute = start_minute

    feasible = []
    for candidate in candidates:
        if _is_existing_location(candidate, existing_locations):
            continue
        if candidate.get("latitude") is None or candidate.get("longitude") is None:
            continue
        try:
            to_stop = transit_itinerary.plan_leg(
                origin, candidate, current_minute, day["service_day"], walk_bands,
            )
            to_destination = transit_itinerary.plan_leg(
                candidate, resolved_end, to_stop["arrival_minute"], day["service_day"], walk_bands,
            )
        except ValueError:
            continue
        if to_destination["arrival_minute"] <= deadline:
            feasible.append(candidate)
        if len(feasible) == 3:
            break
    return feasible


def _is_existing_location(candidate: dict, existing_locations: list[dict]) -> bool:
    candidate_names = {
        _normalize_place(candidate.get(key, ""))
        for key in ("name", "address", "title")
        if _normalize_place(candidate.get(key, ""))
    }
    for existing in existing_locations:
        existing_names = {
            _normalize_place(existing.get(key, ""))
            for key in ("name", "address", "label", "resolved_address")
            if _normalize_place(existing.get(key, ""))
        }
        if candidate_names & existing_names:
            return True
        if all(existing.get(key) is not None for key in ("latitude", "longitude")) and all(
            candidate.get(key) is not None for key in ("latitude", "longitude")
        ):
            if transit_itinerary._distance_m(candidate, existing) <= 50:
                return True
    return False


def _recommend_stops(
    day: dict,
    result_day: dict,
    free_minutes: int,
    resolved_end: dict,
    walk_bands: list[dict],
    existing_locations: list[dict],
) -> dict:
    start = day.get("start", {})
    end = day.get("end", {})
    query = " ".join((
        start.get("name", ""), start.get("address", ""),
        end.get("name", ""), end.get("address", ""), "부산 테마 여행 코스",
    )).strip()
    try:
        courses = _enrich_course_locations(theme_course_store.search_courses(query, limit=10))
    except Exception:
        courses = []

    themed = [
        {
            "id": course.get("id"),
            "name": course.get("title") or course.get("headline") or "테마 코스 장소",
            "address": course.get("address", ""),
            "latitude": course.get("latitude"),
            "longitude": course.get("longitude"),
            "theme": course.get("theme", ""),
            "description": course.get("headline") or course.get("subtitle") or course.get("places", ""),
            "location_source": course.get("location_source", "theme_course"),
            "visit_minutes": 0,
        }
        for course in courses
        if course.get("address") or (
            course.get("latitude") is not None and course.get("longitude") is not None
        )
    ]
    feasible_themed = _filter_feasible_stops(
        day, result_day, themed, resolved_end, walk_bands, existing_locations,
    )
    if feasible_themed:
        return {"source": "theme_course", "items": feasible_themed}

    try:
        from repositories.stays import get_tourist_attractions

        attractions = get_tourist_attractions()
    except Exception:
        attractions = []
    end_location = resolved_end
    if end_location["latitude"] is None or end_location["longitude"] is None:
        return {"source": "tourism_list", "items": []}
    attractions = sorted(
        attractions,
        key=lambda place: transit_itinerary._distance_m(end_location, place),
    )
    tourism_candidates = [
        {
            "id": place.get("id"),
            "name": place.get("name", "관광지"),
            "address": place.get("address", ""),
            "latitude": place.get("latitude"),
            "longitude": place.get("longitude"),
            "theme": place.get("category", "관광지"),
            "description": f"도착지에서 가까운 관광지 · 도착 전 여유 약 {free_minutes}분",
            "location_source": "tourism_list",
            "visit_minutes": 0,
        }
        for place in attractions
    ]
    feasible_attractions = _filter_feasible_stops(
        day, result_day, tourism_candidates, resolved_end, walk_bands, existing_locations,
    )
    return {
        "source": "tourism_list",
        "items": feasible_attractions,
    }


def _generate_grounded_answer(
    question: str,
    courses: list[dict],
    analytics: dict | None,
    language: str,
) -> str:
    if not courses or not os.getenv("OPENAI_API_KEY", "").strip():
        return ""

    from services.chatbot import request_response

    language_name = {
        "ko": "Korean",
        "en": "English",
        "ja": "Japanese",
        "zh-CN": "Simplified Chinese",
        "zh-TW": "Traditional Chinese",
    }.get(language, "Korean")
    payload = {
        "model": os.getenv("OPENAI_MODEL", "gpt-6-luna"),
        "instructions": (
            f"당신은 부산 여행 코스 안내자입니다. 검색된 CSV와 제공된 관광 통계만 근거로 {language_name}로 간결히 답하세요. "
            "검색 결과에 없는 장소, 이동 시간, 운영 정보, 접근성, 비용을 만들지 마세요. "
            "각 코스의 순서는 CSV에 명시된 장소 목록을 유지하고, 정보가 없으면 추측하지 마세요. "
            "질문에 맞는 코스를 소개하고, 구체적인 장소명은 검색 결과와 일치하게 적으세요. "
            "관광 통계가 있으면 해당 집계 범위와 수치를 바꾸지 말고, 별도의 참고 설명 한 문장으로 덧붙이세요. "
            "통계 결과가 질문과 직접 관련되지 않으면 코스 순위의 근거처럼 표현하지 마세요."
        ),
        "input": json.dumps(
            {
                "question": question,
                "retrieved_courses": courses,
                "tourism_statistics": analytics,
            },
            ensure_ascii=False,
        ),
        "max_output_tokens": 700,
        "store": False,
    }
    if payload["model"].startswith("gpt-6"):
        payload["reasoning"] = {"effort": "low"}
    try:
        response = request_response(payload)
    except Exception:
        return ""
    return "\n".join(
        part.get("text", "")
        for item in response.get("output", [])
        for part in item.get("content", [])
        if part.get("type") == "output_text"
    ).strip()


def search(question: str, district: str, theme: str, limit: int, language: str = "ko", travel_date: str | None = None, exclude_course_ids: list[str] | None = None, single_limit: int | None = None, multi_limit: int | None = None, include_context: bool = True):
    inferred_district, inferred_theme = theme_course_store.infer_filters(question)
    district = district or inferred_district
    theme = theme or inferred_theme
    season = _season_for_date(travel_date)
    courses = _enrich_course_places(
        _enrich_course_locations(theme_course_store.search_courses(question, district, theme, limit, exclude_course_ids=exclude_course_ids, single_limit=single_limit, multi_limit=multi_limit))
    )
    if season:
        courses.sort(key=lambda course: _seasonal_signal(course, season) != 1)
    if not include_context:
        return {"courses": courses, "answer": "", "analytics": None, "analytics_contextual": False, "analytics_note": None}
    needs_specific_stats = bool(ANALYTICS_TERMS.search(question))
    stats_question = question if needs_specific_stats else (
        f"{district} 관광객 방문 현황과 최근 추이" if district
        else "부산 관광객 방문 현황과 구군별 방문 추이"
    )
    analytics = None
    analytics_note = None
    try:
        from services.planning_nl2sql import retrieve

        context = retrieve(stats_question, {"period": {}}, mode="data")
        document = next(
            (item for item in context.get("documents", []) if item.get("data", {}).get("rows")),
            None,
        )
        if document:
            analytics = {
                "source": document.get("source", "관광 데이터 DB 분석"),
                "title": document.get("title", "관광 통계"),
                "rows": document["data"]["rows"][:5],
            }
        else:
            analytics_note = "참고할 관광 통계 결과가 없어 코스 정보만 표시합니다."
    except Exception:
        # Keep course recommendations usable if NL2SQL or the tourism database is unavailable.
        analytics_note = "관광 통계를 조회하지 못해 코스 정보를 먼저 표시합니다."

    return {
        "courses": courses,
        "answer": _generate_grounded_answer(question, courses, analytics, language),
        "analytics": analytics,
        "analytics_contextual": not needs_specific_stats,
        "analytics_note": analytics_note,
    }
