"""Metadata-filtered, grounded itinerary recommendations with optional NL2SQL context."""

import json
import os
import re

from repositories import theme_course_store


ANALYTICS_TERMS = re.compile(
    r"통계|데이터|수치|방문|관광객|외국인|내국인|몇\s*명|몇\s*건|얼마나|"
    r"증가|감소|추이|추세|비교|비율|비중|소비|지출|인기|선호|핫플|"
    r"많이\s*(?:가|찾|방문)|가장|최고|최다|최소|순위|지역별|월별|국가별|연령별|"
    r"trend|statistic|data|visit|tourist|foreigner|compare|popular|preferred|ranking|most|spending",
    re.IGNORECASE,
)


def get_options():
    return theme_course_store.get_filter_options()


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


def search(question: str, district: str, theme: str, limit: int, language: str = "ko"):
    inferred_district, inferred_theme = theme_course_store.infer_filters(question)
    district = district or inferred_district
    theme = theme or inferred_theme
    courses = theme_course_store.search_courses(question, district, theme, limit)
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
