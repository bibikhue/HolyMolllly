import json
import os
import re
from datetime import datetime
from itertools import combinations
from pathlib import Path

from repositories import countries, industries, sigungu, visit_patterns
from services.chatbot import request_response


PURPOSES = {
    "basic": "기본 정기 해석",
    "infrastructure": "관광 인프라 확충 검토",
    "dispersion": "관광객 분산 검토",
}
BOUNDARY_FILE = Path(__file__).resolve().parents[2] / "frontend" / "src" / "data" / "busan-districts.geojson"
INFRASTRUCTURE_MIN_VISITOR_RANK = 9
INFRASTRUCTURE_LOW_SPENDING_RANK = 5
HIGH_CONCENTRATION_RANK = 8


def _shift_month(value, offset):
    year, month = map(int, value.split("-"))
    serial = year * 12 + month - 1 + offset
    return f"{serial // 12:04d}-{serial % 12 + 1:02d}"


def get_month_options():
    visitor_months = set(countries.get_visit_months())
    sales_months = set(industries.get_sales_overview_months())
    months = sorted(visitor_months & sales_months)
    if not months:
        raise ValueError(503, "방문객과 소비 자료의 조회 기간을 확인할 수 없습니다.")
    years = sorted({value[:4] for value in months}, reverse=True)
    return {"start_ym": months[0], "end_ym": months[-1], "months": months, "years": years, "default_ym": months[-1]}


def _district_visitors(start_month, end_month=None):
    end_month = end_month or start_month
    _, foreign_rows = visit_patterns.get_region_visitor_comparison(start_month, end_month)
    if not foreign_rows:
        return None
    totals = {}
    for row in foreign_rows:
        code = str(row["sgg_cd"])
        totals[code] = totals.get(code, 0) + int(row["visitor_cnt"] or 0)
    return totals


def _district_sales(rows, month):
    totals = {}
    for row in rows:
        if str(row["base_ym"])[:7] != month:
            continue
        code = str(row["sgg_cd"])
        totals[code] = totals.get(code, 0) + int(row["sales_amt"] or 0)
    return totals


def _district_sales_range(rows, start, end):
    totals = {}
    for row in rows:
        month = str(row["base_ym"])[:7]
        if start <= month <= end:
            code = str(row["sgg_cd"])
            totals[code] = totals.get(code, 0) + int(row["sales_amt"] or 0)
    return totals


def _polygon_rings(geometry):
    if geometry["type"] == "Polygon":
        yield from geometry["coordinates"]
    elif geometry["type"] == "MultiPolygon":
        for polygon in geometry["coordinates"]:
            yield from polygon


def _segments(geometry):
    for ring in _polygon_rings(geometry):
        for start, end in zip(ring, ring[1:]):
            yield tuple(start), tuple(end)


def _segment_bounds(segment):
    start, end = segment
    return min(start[0], end[0]), min(start[1], end[1]), max(start[0], end[0]), max(start[1], end[1])


def _bounds_overlap(first, second, epsilon=1e-8):
    return (first[0] <= second[2] + epsilon and first[2] + epsilon >= second[0]
            and first[1] <= second[3] + epsilon and first[3] + epsilon >= second[1])


def _on_segment(point, start, end, epsilon=1e-8):
    cross = (point[1] - start[1]) * (end[0] - start[0]) - (point[0] - start[0]) * (end[1] - start[1])
    if abs(cross) > epsilon:
        return False
    return (min(start[0], end[0]) - epsilon <= point[0] <= max(start[0], end[0]) + epsilon
            and min(start[1], end[1]) - epsilon <= point[1] <= max(start[1], end[1]) + epsilon)


def _segments_touch(a, b):
    a1, a2 = a
    b1, b2 = b
    orientation = lambda p, q, r: (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    o1, o2, o3, o4 = orientation(a1, a2, b1), orientation(a1, a2, b2), orientation(b1, b2, a1), orientation(b1, b2, a2)
    eps = 1e-8
    if ((o1 > eps and o2 < -eps or o1 < -eps and o2 > eps)
            and (o3 > eps and o4 < -eps or o3 < -eps and o4 > eps)):
        return True
    return ((abs(o1) <= eps and _on_segment(b1, a1, a2))
            or (abs(o2) <= eps and _on_segment(b2, a1, a2))
            or (abs(o3) <= eps and _on_segment(a1, b1, b2))
            or (abs(o4) <= eps and _on_segment(a2, b1, b2)))


def _share_boundary(a, b):
    if not _segments_touch(a, b):
        return False
    a1, a2 = a
    b1, b2 = b
    if abs((a2[0] - a1[0]) * (b2[1] - b1[1]) - (a2[1] - a1[1]) * (b2[0] - b1[0])) > 1e-8:
        return False
    axis = 0 if abs(a2[0] - a1[0]) >= abs(a2[1] - a1[1]) else 1
    return min(max(a1[axis], a2[axis]), max(b1[axis], b2[axis])) - max(min(a1[axis], a2[axis]), min(b1[axis], b2[axis])) > 1e-7


def get_adjacent_districts():
    with BOUNDARY_FILE.open(encoding="utf-8") as source:
        features = json.load(source)["features"]
    districts = [
        {"code": str(feature["properties"]["SIG_CD"]), "geometry": feature["geometry"],
         "segments": list(_segments(feature["geometry"]))}
        for feature in features if str(feature["properties"]["SIG_CD"]).startswith("26")
    ]
    adjacent = {district["code"]: set() for district in districts}
    for first, second in combinations(districts, 2):
        first_bounds = _geometry_bounds(first["geometry"])
        second_bounds = _geometry_bounds(second["geometry"])
        if not _bounds_overlap(first_bounds, second_bounds):
            continue
        first_segments = [(segment, _segment_bounds(segment)) for segment in first["segments"] if _bounds_overlap(_segment_bounds(segment), second_bounds)]
        second_segments = [(segment, _segment_bounds(segment)) for segment in second["segments"] if _bounds_overlap(_segment_bounds(segment), first_bounds)]
        if any(_share_boundary(a, b) for a, a_bounds in first_segments for b, b_bounds in second_segments if _bounds_overlap(a_bounds, b_bounds)):
            adjacent[first["code"]].add(second["code"])
            adjacent[second["code"]].add(first["code"])
    return {code: sorted(codes) for code, codes in adjacent.items()}


def _geometry_bounds(geometry):
    points = [point for ring in _polygon_rings(geometry) for point in ring]
    return min(point[0] for point in points), min(point[1] for point in points), max(point[0] for point in points), max(point[1] for point in points)


def _rank(values, reverse=True):
    ordered = sorted(values.items(), key=lambda item: ((-item[1] if reverse else item[1]), item[0]))
    return {code: index + 1 for index, (code, _) in enumerate(ordered)}


def _purpose_candidates(purpose, districts, adjacency):
    visitor_values = {item["sgg_cd"]: item["visitors"] for item in districts if item["visitors"] is not None}
    spending_values = {item["sgg_cd"]: item["spending"] for item in districts if item["spending"] is not None}
    visitor_ranks = _rank(visitor_values)
    spending_ranks = _rank(spending_values)
    by_code = {item["sgg_cd"]: item for item in districts}
    if purpose == "basic":
        return {"type": purpose, "candidates": [], "rank_rule": "전체 구·군의 방문 규모와 총 소비, 기간별 변화를 정기적으로 해석하며 정책 후보 지역은 별도로 선정하지 않습니다."}

    if purpose == "infrastructure":
        candidates = []
        for code in visitor_values.keys() & spending_values.keys():
            if visitor_ranks[code] >= INFRASTRUCTURE_MIN_VISITOR_RANK and spending_ranks[code] > len(spending_ranks) - INFRASTRUCTURE_LOW_SPENDING_RANK:
                item = by_code[code]
                candidates.append({
                    "district": item,
                    "visitor_rank": visitor_ranks[code],
                    "spending_rank": spending_ranks[code],
                })
        visitor_midpoint = len(visitor_ranks) // 2 + 1
        return {"type": purpose, "candidates": candidates, "rank_rule": f"방문 {visitor_midpoint}위부터 · 총 소비 하위 {INFRASTRUCTURE_LOW_SPENDING_RANK}위 이내"}

    concentrated = [code for code in visitor_values.keys() & spending_values.keys()
                    if visitor_ranks[code] <= HIGH_CONCENTRATION_RANK and spending_ranks[code] <= HIGH_CONCENTRATION_RANK]
    candidates = []
    for source_code in concentrated:
        source = by_code[source_code]
        neighbor_candidates = []
        for neighbor_code in adjacency.get(source_code, []):
            if neighbor_code not in visitor_values or neighbor_code not in spending_values:
                continue
            if visitor_values[neighbor_code] >= visitor_values[source_code] or spending_values[neighbor_code] >= spending_values[source_code]:
                continue
            neighbor = by_code.get(neighbor_code)
            if not neighbor:
                continue
            neighbor_candidates.append({
                "source": source,
                "district": neighbor,
                "source_visitor_rank": visitor_ranks[source_code],
                "source_spending_rank": spending_ranks[source_code],
                "visitor_rank": visitor_ranks[neighbor_code],
                "spending_rank": spending_ranks[neighbor_code],
                "visitor_difference": source["visitors"] - neighbor["visitors"],
                "spending_difference": source["spending"] - neighbor["spending"],
            })
        if neighbor_candidates:
            neighbor_candidates.sort(key=lambda item: (-(item["visitor_rank"] + item["spending_rank"]), -item["visitor_rank"], -item["spending_rank"], item["district"]["name"]))
            candidates.append(neighbor_candidates[0])
    candidates.sort(key=lambda item: item["source"]["name"])
    return {"type": purpose, "candidates": candidates, "high_concentration_districts": [by_code[code] for code in concentrated], "rank_rule": f"방문·소비 각각 상위 {HIGH_CONCENTRATION_RANK}위 이내 집중 지역별로, 두 지표가 모두 낮은 인접 구·군 중 방문·소비 순위 합산값이 가장 높은 한 곳"}


def _analysis_prompt(purpose, month, previous, year_ago, candidates, districts, period_type="monthly", period_label=None, previous_period_label=None):
    schema = {"type": "object", "properties": {"summary": {"type": "string"}, "findings": {"type": "array", "items": {"type": "string"}}, "policy_reference": {"type": "string"}}, "required": ["summary", "findings", "policy_reference"], "additionalProperties": False}
    evidence = json.dumps({"period_type": period_type, "period_label": period_label, "previous_period_label": previous_period_label,
                           "month": month, "previous_month": previous, "year_ago_month": year_ago,
                           "purpose": PURPOSES[purpose], "rank_rule": candidates["rank_rule"],
                           "candidates": candidates, "all_districts": districts}, ensure_ascii=False, allow_nan=False)
    purpose_instructions = {
        "basic": "기본 정기 해석에서는 전체 구·군의 방문 규모와 총 소비, 기간별 변화에서 눈에 띄는 흐름을 설명하세요. 특정 구·군을 인프라 확충 또는 관광객 분산 정책 후보로 선정하거나 권고하지 마세요. 후보 목록이 비어 있는 것은 정상입니다. ",
        "infrastructure": "관광 인프라 확충 검토에서는 중간 이하 방문 순위와 낮은 구·군 총 소비 순위의 조합을 확인 필요 신호로 설명하고 인프라 부족으로 단정하지 마세요. ",
        "dispersion": "관광객 분산 검토에서는 고집중 지역과 실제 경계를 맞댄 비교 지역을 구분하고, 인접성만으로 분산 효과를 보장하지 마세요. ",
    }
    instructions = (
        f"당신은 부산 관광정책 검토용 {'연간' if period_type == 'annual' else '월간'} 분석 리포트를 작성합니다. 제공된 JSON 수치만 근거로 한국어 JSON을 작성하세요. "
        "원인이나 인과관계, 시설 부족, 정책 효과를 단정하지 마세요. 목적별 기준과 자료 단위를 지키고, 정책 후보 선정이 목적일 때만 후보 유무를 설명하세요. "
        + purpose_instructions[purpose]
        + ("방문과 소비의 연간 규모·전년 동기 변화를 살펴 의미 있는 관찰을 0~5개 findings에 작성하세요. " if period_type == "annual" else "방문과 소비의 규모·전월 변화·전년 동월 변화를 함께 살펴 의미 있는 관찰을 0~5개 findings에 작성하세요. ") +
        "의미 있는 관찰이 없으면 findings를 빈 배열로 두세요. 문장은 구체적으로 작성하되 각 항목은 2~4문장으로 제한하세요."
    )
    payload = {
        "model": os.getenv("OPENAI_MODEL", "gpt-6-luna"), "instructions": instructions,
        "input": [{"role": "user", "content": f"분석 기간: {period_label or month}\n비교 기간: {previous_period_label or previous}\n분석 목적: {PURPOSES[purpose]}\n분석 자료(JSON):\n{evidence}"}],
        "text": {"format": {"type": "json_schema", "name": "tourism_policy_report", "strict": True, "schema": schema}},
        "max_output_tokens": 4000, "store": False,
    }
    if payload["model"].startswith("gpt-6"):
        payload["reasoning"] = {"effort": "low"}
    return payload


def _request_analysis(purpose, month, previous, year_ago, candidates, districts, period_type="monthly", period_label=None, previous_period_label=None):
    if not os.getenv("OPENAI_API_KEY", "").strip():
        return None, "AI 해석을 사용할 수 없습니다. 서버에 OPENAI_API_KEY가 설정되어 있지 않습니다."
    try:
        payload = _analysis_prompt(purpose, month, previous, year_ago, candidates, districts, period_type, period_label, previous_period_label)
        response = request_response(payload)
        incomplete = response.get("incomplete_details") or {}
        if response.get("status") == "incomplete" and incomplete.get("reason") == "max_output_tokens":
            retry_payload = dict(payload)
            retry_payload["max_output_tokens"] = 8000
            retry_payload["instructions"] += "\n분석을 끝까지 작성하고, JSON 스키마에 맞는 짧은 결과만 반환하세요."
            response = request_response(retry_payload)

        output = response.get("output_text", "")
        if not output:
            output = "\n".join(
                part.get("text", "")
                for item in response.get("output", []) if isinstance(item, dict) and item.get("type") == "message"
                for part in item.get("content", []) if isinstance(part, dict) and part.get("type") in ("output_text", "text")
            ).strip()
        if not output:
            status = response.get("status", "unknown")
            reason = (response.get("incomplete_details") or {}).get("reason")
            if reason == "max_output_tokens":
                return None, "AI 응답이 출력 토큰 한도에서 끝나 완성되지 않았습니다. 요약 길이를 줄여 다시 시도해 주세요."
            if status == "incomplete":
                return None, "AI 응답이 완료되지 않았습니다. 잠시 뒤 다시 생성해 주세요."
            return None, f"AI가 비어 있는 응답을 반환했습니다 (상태: {status}). 서버 설정과 API 모델 접근 권한을 확인해 주세요."

        analysis = json.loads(output)
        required = {"summary", "findings", "policy_reference"}
        if (not isinstance(analysis, dict) or set(analysis) != required
                or not isinstance(analysis["summary"], str)
                or not isinstance(analysis["findings"], list)
                or any(not isinstance(item, str) for item in analysis["findings"])
                or not isinstance(analysis["policy_reference"], str)):
            return None, "AI 응답의 형식이 리포트 스키마와 일치하지 않습니다. 서버 로그를 확인해 주세요."
        return analysis, ""
    except json.JSONDecodeError:
        return None, "AI 응답을 JSON으로 읽지 못했습니다. 응답 토큰 한도와 모델 지원 여부를 확인해 주세요."
    except ValueError as error:
        if len(error.args) == 2 and isinstance(error.args[0], int) and isinstance(error.args[1], str):
            return None, error.args[1]
        return None, "AI API 요청이 실패했습니다. API 응답과 모델 설정을 확인해 주세요."
    except (KeyError, TypeError, AttributeError):
        return None, "AI 응답을 리포트 형식으로 처리하지 못했습니다. 서버 응답 구조를 확인해 주세요."


def generate_monthly_report(payload):
    if not isinstance(payload, dict):
        raise ValueError(400, "리포트 요청 형식이 올바르지 않습니다.")
    period_type = payload.get("period_type", "monthly")
    month = payload.get("month")
    year = payload.get("year")
    end_month = payload.get("end_month")
    purpose = payload.get("purpose", "basic")
    if period_type not in ("monthly", "annual"):
        raise ValueError(400, "지원하지 않는 보고 기간입니다.")
    if not isinstance(purpose, str) or purpose not in PURPOSES:
        raise ValueError(400, "지원하지 않는 분석 목적입니다.")
    options = get_month_options()
    available_months = options["months"]
    if period_type == "monthly":
        if not isinstance(month, str) or not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", month):
            raise ValueError(400, "조회 월은 YYYY-MM 형식이어야 합니다.")
        if month not in available_months:
            raise ValueError(400, "선택한 월의 방문객과 소비 자료를 찾을 수 없습니다.")
        current_start = current_end = month
        previous, year_ago = _shift_month(month, -1), _shift_month(month, -12)
        comparison_start, comparison_end = year_ago, month
        period_label, previous_label = month, previous
        year_ago_label = year_ago
    else:
        if not isinstance(year, str) or not re.fullmatch(r"\d{4}", year) or year not in options["years"]:
            raise ValueError(400, "선택한 연도의 방문객과 소비 자료를 찾을 수 없습니다.")
        if not isinstance(end_month, str) or not re.fullmatch(r"(0[1-9]|1[0-2])", end_month):
            raise ValueError(400, "조회 종료 월은 01~12 형식이어야 합니다.")
        requested_month = f"{year}-{end_month}"
        if requested_month not in available_months:
            raise ValueError(400, "선택한 연도와 월의 방문객·소비 자료를 찾을 수 없습니다.")
        year_months = [value for value in available_months if value.startswith(f"{year}-") and value <= requested_month]
        previous_year = str(int(year) - 1)
        previous_month_numbers = {value[5:7] for value in available_months if value.startswith(f"{previous_year}-") and value[5:7] <= end_month}
        matched_month_numbers = sorted({value[5:7] for value in year_months} & previous_month_numbers)
        if not year_months:
            raise ValueError(400, "선택한 연도의 공통 자료가 없습니다.")
        # 연도 기준은 선택 종료 월까지 누적하고, 비교는 공통 제공 월로 맞춥니다.
        current_month_numbers = sorted({value[5:7] for value in year_months} & set(matched_month_numbers))
        if not current_month_numbers:
            current_month_numbers = sorted({value[5:7] for value in year_months})
        current_start, current_end = f"{year}-{current_month_numbers[0]}", f"{year}-{current_month_numbers[-1]}"
        if matched_month_numbers:
            comparison_start = f"{previous_year}-{matched_month_numbers[0]}"
            comparison_end = f"{previous_year}-{matched_month_numbers[-1]}"
        else:
            comparison_start = comparison_end = None
        month = current_end
        previous = comparison_end
        year_ago = previous
        first_month = str(int(current_month_numbers[0]))
        last_month = str(int(current_month_numbers[-1]))
        period_label = f"{year}년 {first_month}~{last_month}월"
        previous_label = f"{previous_year}년 {first_month}~{last_month}월" if matched_month_numbers else "비교 자료 없음"
        year_ago_label = previous_label

    sales_rows = industries.get_sales_overview(comparison_start or current_start, current_end)
    sales_months = _months_with_sales(sales_rows)
    if period_type == "monthly":
        visitors = {key: _district_visitors(key, key) for key in (month, previous, year_ago)}
        spending = {key: _district_sales(sales_rows, key) for key in (month, previous, year_ago)}
        current_visitors, comparison_visitors = visitors[month], visitors[previous]
        current_spending, comparison_spending = spending[month], spending[previous]
        year_visitors, year_spending = visitors[year_ago], spending[year_ago]
    else:
        current_visitors = _district_visitors(current_start, current_end)
        comparison_visitors = _district_visitors(comparison_start, comparison_end) if comparison_start else None
        current_spending = _district_sales_range(sales_rows, current_start, current_end)
        comparison_spending = _district_sales_range(sales_rows, comparison_start, comparison_end) if comparison_start else None
        year_visitors, year_spending = comparison_visitors, comparison_spending
    districts = []
    for district in sigungu.get_sigungu("26"):
        code = str(district["sgg_cd"])
        current_v = current_visitors.get(code) if current_visitors is not None else None
        previous_v = comparison_visitors.get(code) if comparison_visitors is not None else None
        year_v = year_visitors.get(code) if year_visitors is not None else None
        current_s = current_spending.get(code) if period_type == "annual" or month in sales_months else None
        previous_s = comparison_spending.get(code) if comparison_spending is not None and (period_type == "annual" or previous in sales_months) else None
        year_s = year_spending.get(code) if year_spending is not None and (period_type == "annual" or year_ago in sales_months) else None
        districts.append({"sgg_cd": code, "name": district["sgg_nm"], "visitors": current_v, "spending": current_s,
                          "visitor_change": _change(current_v, previous_v), "visitor_year_change": _change(current_v, year_v),
                          "spending_change": _change(current_s, previous_s), "spending_year_change": _change(current_s, year_s)})

    adjacency = get_adjacent_districts()
    candidates = _purpose_candidates(purpose, districts, adjacency)
    analysis, analysis_error = _request_analysis(purpose, month, previous, year_ago, candidates, districts, period_type, period_label, previous_label)
    return {
        "period_type": period_type, "year": year, "period_label": period_label,
        "previous_period_label": previous_label, "month": month,
        "previous_month": previous, "year_ago_month": year_ago,
        "purpose": purpose, "purpose_label": PURPOSES[purpose], "rank_rule": candidates["rank_rule"],
        "districts": districts, "adjacency": adjacency, "candidates": candidates,
        "analysis": analysis, "analysis_error": analysis_error,
        "data_note": "방문객은 tourist_counts의 외국인 관광객 집계, 소비는 foreign_epay_spending의 외국인 간편결제 소비(천원)입니다. 소비액은 구·군별 총액이며 방문객당 소비가 아닙니다. 순위와 변화만으로 시설 부족, 원인 또는 정책 효과를 단정할 수 없습니다.",
        "generated_at": datetime.now().astimezone().isoformat(),
    }


def _months_with_sales(rows):
    return {str(row["base_ym"])[:7] for row in rows}


def _change(current, baseline):
    if current is None or baseline is None:
        return {"amount": None, "percent": None}
    amount = current - baseline
    return {"amount": amount, "percent": amount / baseline * 100 if baseline else None}


def generate_monthly_report_docx(report):
    from services.report_docx import build_report_docx

    return build_report_docx(report)
