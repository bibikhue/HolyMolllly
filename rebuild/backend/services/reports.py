import json
import math
import os
import re
from datetime import datetime
from itertools import combinations
from pathlib import Path

from repositories import countries, industries, sigungu, stays, visit_patterns
from services.chatbot import request_response
from services.dispersion_candidates import nearby_destination, resource_destinations
from services.country_clusters import get_country_clusters as get_country_cluster_analysis


PURPOSES = {
    "basic": "정기 해석",
    "infrastructure": "관광 인프라 확충 검토",
    "dispersion": "관광객 분산 검토",
}
BOUNDARY_FILE = Path(__file__).resolve().parents[2] / "frontend" / "src" / "data" / "busan-districts.geojson"
INFRASTRUCTURE_VISITOR_MAX_RANK = 8
INFRASTRUCTURE_LOW_SPENDING_RANK = 5
HIGH_CONCENTRATION_RANK = 8
DISTANT_RESOURCE_RANK = 8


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
    complete_years = [year for year in years if all(f"{year}-{month:02d}" in months for month in range(1, 13))]
    return {"start_ym": months[0], "end_ym": months[-1], "months": months, "years": years,
            "complete_years": complete_years, "default_ym": months[-1]}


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


def _industry_spending_changes(rows, sgg_cd, current_start, current_end, previous_start, previous_end):
    if not previous_start or not previous_end:
        return None
    current, previous = {}, {}
    for row in rows:
        if str(row["sgg_cd"]) != str(sgg_cd):
            continue
        month = str(row["base_ym"])[:7]
        industry = row.get("industry_nm")
        if not industry:
            continue
        if current_start <= month <= current_end:
            current[industry] = current.get(industry, 0) + int(row["sales_amt"] or 0)
        elif previous_start <= month <= previous_end:
            previous[industry] = previous.get(industry, 0) + int(row["sales_amt"] or 0)
    return [{
        "industry": industry,
        "current_spending": current.get(industry, 0),
        "previous_spending": previous.get(industry, 0),
        "amount": current.get(industry, 0) - previous.get(industry, 0),
        "percent": ((current.get(industry, 0) - previous.get(industry, 0)) / previous[industry] * 100) if previous.get(industry) else None,
    } for industry in sorted(current.keys() | previous.keys(), key=lambda name: (current.get(name, 0) - previous.get(name, 0), name))]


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


def _point_in_ring(point, ring):
    x, y = point
    inside = False
    for start, end in zip(ring, ring[1:]):
        if _on_segment(point, tuple(start), tuple(end), epsilon=1e-8):
            return True
        x1, y1 = start
        x2, y2 = end
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            inside = not inside
    return inside


def _point_in_geometry(point, geometry):
    polygons = geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]]
    for polygon in polygons:
        if polygon and _point_in_ring(point, polygon[0]) and not any(_point_in_ring(point, hole) for hole in polygon[1:]):
            return True
    return False


def _tourist_attraction_counts():
    try:
        places = stays.get_tourist_attractions()
        with BOUNDARY_FILE.open(encoding="utf-8") as source:
            features = json.load(source)["features"]
    except Exception:
        return None

    districts = [{
        "code": str(feature["properties"]["SIG_CD"]),
        "geometry": feature["geometry"],
        "bounds": _geometry_bounds(feature["geometry"]),
    } for feature in features if str(feature["properties"].get("SIG_CD", "")).startswith("26")]
    if not districts:
        return None

    counts = {district["code"]: 0 for district in districts}
    for place in places:
        try:
            point = (float(place["longitude"]), float(place["latitude"]))
        except (KeyError, TypeError, ValueError):
            continue
        for district in districts:
            bounds = district["bounds"]
            if bounds[0] <= point[0] <= bounds[2] and bounds[1] <= point[1] <= bounds[3] and _point_in_geometry(point, district["geometry"]):
                counts[district["code"]] += 1
                break
    return counts


def _distance_meters(first, second):
    lat1, lon1 = math.radians(first[1]), math.radians(first[0])
    lat2, lon2 = math.radians(second[1]), math.radians(second[0])
    delta_lat, delta_lon = lat2 - lat1, lon2 - lon1
    haversine = math.sin(delta_lat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(delta_lon / 2) ** 2
    return 6_371_000 * 2 * math.asin(math.sqrt(haversine))


def _is_within(point, locations, radius_meters):
    if locations is None:
        return None
    latitude_margin = radius_meters / 110_574
    longitude_margin = radius_meters / (111_320 * max(math.cos(math.radians(point[1])), 0.1))
    for location in locations:
        if abs(location[1] - point[1]) > latitude_margin or abs(location[0] - point[0]) > longitude_margin:
            continue
        if _distance_meters(point, location) <= radius_meters:
            return True
    return False


def _tourist_transit_access():
    """Count 부산명소 with nearby bus stops and subway stations by district."""
    try:
        places = stays.get_tourist_attractions()
        with BOUNDARY_FILE.open(encoding="utf-8") as source:
            features = json.load(source)["features"]
    except Exception:
        return None

    try:
        bus_stops = [(float(stop["longitude"]), float(stop["latitude"])) for stop in stays.get_bus_stops()]
    except Exception:
        bus_stops = None

    try:
        subway_path = Path(__file__).resolve().parents[2] / "frontend" / "src" / "components" / "public_TransPort" / "busan_train_v7.geojson"
        with subway_path.open(encoding="utf-8") as source:
            subway_features = json.load(source)["features"]
        subway_stations = sorted({
            (round(float(feature["geometry"]["coordinates"][0]), 6), round(float(feature["geometry"]["coordinates"][1]), 6))
            for feature in subway_features
            if feature.get("geometry", {}).get("type") == "Point"
            and feature.get("properties", {}).get("stn_name")
        })
    except Exception:
        subway_stations = None

    districts = [{
        "code": str(feature["properties"]["SIG_CD"]), "geometry": feature["geometry"],
        "bounds": _geometry_bounds(feature["geometry"]),
    } for feature in features if str(feature["properties"].get("SIG_CD", "")).startswith("26")]
    place_points = {district["code"]: [] for district in districts}
    for place in places:
        try:
            point = (float(place["longitude"]), float(place["latitude"]))
        except (KeyError, TypeError, ValueError):
            continue
        for district in districts:
            bounds = district["bounds"]
            if bounds[0] <= point[0] <= bounds[2] and bounds[1] <= point[1] <= bounds[3] and _point_in_geometry(point, district["geometry"]):
                place_points[district["code"]].append(point)
                break

    access = {}
    for code, points in place_points.items():
        bus_count = sum(_is_within(point, bus_stops, 500) is True for point in points) if bus_stops is not None else None
        subway_count = sum(_is_within(point, subway_stations, 1000) is True for point in points) if subway_stations is not None else None
        nearby_bus_stops = sum(any(_distance_meters(point, stop) <= 500 for point in points) for stop in bus_stops) if bus_stops is not None else None
        nearby_subway_stations = sum(any(_distance_meters(point, station) <= 1000 for point in points) for station in subway_stations) if subway_stations is not None else None
        access[code] = {
            "attraction_count": len(points),
            "bus_stop_within_500m": bus_count,
            "bus_stop_share": bus_count / len(points) * 100 if bus_count is not None and points else None,
            "subway_station_within_1km": subway_count,
            "subway_station_share": subway_count / len(points) * 100 if subway_count is not None and points else None,
            "nearby_bus_stop_count": nearby_bus_stops,
            "nearby_subway_station_count": nearby_subway_stations,
            "distance_method": "straight_line",
        }
    return access


def _attach_nationality_clusters(candidates, start_ym, end_ym):
    reference_start, reference_end = "2024-01", "2025-12"
    for candidate in candidates.get("candidates", []):
        district = candidate["district"]
        try:
            visitor_rows = countries.get_country_summary(start_ym, end_ym, sgg_cd=district["sgg_cd"])
        except Exception:
            visitor_rows = []
        visitor_total = sum(int(row["tourist_cnt"] or 0) for row in visitor_rows)
        try:
            cluster_result = get_country_cluster_analysis(reference_start, reference_end, sgg_cd=district["sgg_cd"])
            country_clusters = {item["country_cd"]: item for item in cluster_result["data"]}
            cluster_groups = {item["id"]: item for item in cluster_result["clusters"]}
            cluster_status = "available"
        except Exception:
            country_clusters, cluster_groups = {}, {}
            cluster_status = "unavailable"

        nationality_profile = []
        named_rows = [row for row in visitor_rows if row.get("country_nm") != "기타"]
        for row in named_rows[:5]:
            country = country_clusters.get(row["country_cd"])
            cluster = cluster_groups.get(country["cluster"]) if country else None
            industry_profile = []
            higher_features = []
            if cluster:
                industry_profile = sorted(
                    ({"name": feature["name"], "share_pct": round(feature["value"], 1), "standardized": round(feature["standardized"], 2)}
                     for feature in cluster["profile"] if feature["name"].endswith("업")),
                    key=lambda feature: feature["share_pct"], reverse=True,
                )
                higher_features = [feature["name"] for feature in cluster["higher_features"]]
            nationality_profile.append({
                "country_cd": row["country_cd"], "country_nm": row["country_nm"],
                "visitors": int(row["tourist_cnt"] or 0),
                "visitor_share_pct": round(int(row["tourist_cnt"] or 0) / visitor_total * 100, 1) if visitor_total else 0,
                "cluster_name": cluster["name"] if cluster else None,
                "cluster_color": cluster["color"] if cluster else None,
                "cluster_industries": industry_profile,
                "cluster_higher_features": higher_features,
            })
        candidate["nationality_profile"] = nationality_profile
        candidate["nationality_total_visitors"] = visitor_total
        candidate["nationality_cluster_status"] = cluster_status
        candidate["nationality_cluster_period"] = {"start_ym": reference_start, "end_ym": reference_end}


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
            if visitor_ranks[code] <= INFRASTRUCTURE_VISITOR_MAX_RANK and spending_ranks[code] > len(spending_ranks) - INFRASTRUCTURE_LOW_SPENDING_RANK:
                item = by_code[code]
                candidates.append({
                    "district": item,
                    "visitor_rank": visitor_ranks[code],
                    "spending_rank": spending_ranks[code],
                    "rank_gap": spending_ranks[code] - visitor_ranks[code],
                })
        return {"type": purpose, "candidates": candidates,
                "rank_rule": f"방문객 순위 {INFRASTRUCTURE_VISITOR_MAX_RANK}위 이내이면서 총 소비 순위 하위 {INFRASTRUCTURE_LOW_SPENDING_RANK}위 이내인 구·군. 두 순위 간 격차는 방문 규모에 비해 총 소비 순위가 낮은 정도를 나타냅니다."}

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
        selected = nearby_destination(neighbor_candidates)
        if selected is not None:
            candidates.append(selected)
    candidates.sort(key=lambda item: item["source"]["name"])
    sources = sorted((by_code[code] for code in concentrated), key=lambda row: row["name"])
    return {"type": purpose, "candidates": candidates, "high_concentration_districts": sources,
            "distant_candidates": resource_destinations(districts, sources, adjacency, DISTANT_RESOURCE_RANK),
            "distant_resource_rank_limit": DISTANT_RESOURCE_RANK,
            "rank_rule": f"방문·소비 각각 상위 {HIGH_CONCENTRATION_RANK}위 이내 집중 지역에서 두 경로로 분산을 검토합니다. 두 경로 모두 부산명소가 있고, 명소 주변 버스정류장 500m 또는 도시철도역 1km 이내 접근이 최소 한 곳 이상 확인되는 지역만 선정합니다. 인근은 두 지표가 모두 낮은 인접 구·군 중 확인된 교통수단별 명소 접근 비율의 최댓값, 명소 수, 방문·소비 순위 합산값 순으로 우선합니다. 원거리는 집중 지역이 아니고 출발 지역과 비인접한 구·군 중 부산명소 수 상위 {DISTANT_RESOURCE_RANK}위 이내에서 명소 수가 가장 많은 한 곳입니다. 명소 수가 같으면 교통 접근 비율이 높은 순, 방문객과 소비액이 적은 순으로 선정합니다. 교통 접근은 직선거리 기준으로, 출발지에서의 실제 소요시간·환승·배차는 반영하지 않습니다. 비인접은 원거리 검토를 위한 대리 기준이며 실제 이동거리를 뜻하지 않습니다. 명소 수는 수집된 위치 자료 기준이며 자원 품질이나 수용 능력을 증명하지 않습니다."}


def _attach_industry_comparisons(candidates, sales_rows, districts, start_month, end_month):
    if not candidates.get("candidates"):
        return
    spending_by_district = {str(row["sgg_cd"]): float(row["spending"] or 0) for row in districts}
    industry_spending = {}
    for row in sales_rows:
        month = str(row["base_ym"])[:7]
        if not start_month <= month <= end_month:
            continue
        code = str(row["sgg_cd"])
        industry = row.get("industry_nm")
        if not industry:
            continue
        values = industry_spending.setdefault(industry, {})
        values[code] = values.get(code, 0) + float(row["sales_amt"] or 0)

    for district in districts:
        code = str(district["sgg_cd"])
        profile = [
            {"industry": industry, "spending": round(values.get(code, 0))}
            for industry, values in industry_spending.items() if values.get(code, 0) > 0
        ]
        profile.sort(key=lambda item: (-item["spending"], item["industry"]))
        district["industry_spending"] = profile

    for candidate in candidates["candidates"]:
        code = str(candidate["district"]["sgg_cd"])
        district_total = spending_by_district.get(code, 0)
        peer_codes = [peer for peer, total in spending_by_district.items() if peer != code and total > 0]
        comparisons = []
        if district_total > 0 and peer_codes:
            for industry, values in industry_spending.items():
                district_share = values.get(code, 0) / district_total * 100
                peer_shares = sorted(values.get(peer, 0) / spending_by_district[peer] * 100 for peer in peer_codes)
                middle = len(peer_shares) // 2
                peer_median = peer_shares[middle] if len(peer_shares) % 2 else (peer_shares[middle - 1] + peer_shares[middle]) / 2
                gap = district_share - peer_median
                if gap < 0:
                    comparisons.append({
                        "industry": industry,
                        "district_share_pct": round(district_share, 2),
                        "peer_median_share_pct": round(peer_median, 2),
                        "gap_percentage_points": round(gap, 2),
                        "spending": round(values.get(code, 0)),
                    })
        candidate["industry_comparison"] = {
            "start_month": start_month,
            "end_month": end_month,
            "peer_count": len(peer_codes),
            "lower_share_industries": sorted(comparisons, key=lambda item: (item["gap_percentage_points"], item["industry"]))[:5],
        }


def _analysis_prompt(purpose, month, previous, year_ago, candidates, districts, period_type="monthly", period_label=None, previous_period_label=None):
    schema = {"type": "object", "properties": {"summary": {"type": "string"}, "findings": {"type": "array", "items": {"type": "string"}}, "policy_reference": {"type": "string"}}, "required": ["summary", "findings", "policy_reference"], "additionalProperties": False}
    evidence = json.dumps({"period_type": period_type, "period_label": period_label, "previous_period_label": previous_period_label,
                           "month": month, "previous_month": previous, "year_ago_month": year_ago,
                           "purpose": PURPOSES[purpose], "rank_rule": candidates["rank_rule"],
                           "candidates": candidates, "all_districts": districts}, ensure_ascii=False, allow_nan=False)
    purpose_instructions = {
        "basic": "정기 해석은 방문객보다 소비 변화와 업종별 증감 해석에 초점을 두세요. 방문객과 총 소비 방향이 엇갈린 구·군에서는 전년 동기(월간이면 전년 동월) 총 소비 변화와 업종별 감소액 상위 업종을 연결해, 그래프에서 감소가 어느 업종에 집중되는지 설명하세요. 업종별 감소액은 원인을 증명하지 않으므로 영업일·행사·결제 구성 등 확인할 가설로만 제시하세요. 교통 접근 수치는 분석의 중심으로 삼지 말고 소비 해석에 직접 관련될 때만 보조 근거로 짧게 언급하세요. 전체 합계만 나열하지 말고 구체적인 구·군과 업종, 금액·변화율로 설명하세요. 특정 구·군을 인프라 확충 또는 관광객 분산 정책 후보로 선정하거나 권고하지 마세요. ",
        "infrastructure": "관광 인프라 확충 검토에서는 후보가 방문객 상위권인데 구·군 총 소비는 하위권인 순위 불일치가 왜 추가 검토 신호인지 후보별 실제 방문·소비 순위, 순위 격차, 전년 동기(월간이면 전월 및 전년 동월) 증감량과 변화율로 설명하세요. 업종별로는 후보 구·군 총 소비 중 각 업종의 비중을 나머지 구·군 비중의 중앙값과 비교한 결과를 활용해, 상대 비중이 낮은 업종과 차이를 구체적으로 설명하세요. 이는 소비 구성 차이이지 시설 부족이나 업종 수요가 낮다는 증거가 아닙니다. 후보별 방문객 상위 국적과 비중, 해당 국적의 소비 군집 업종, 부산명소 수와 순위도 연결하세요. 국적 소비 군집은 2024~2025년 간편결제 자료 기준이며 방문 기간과 다를 수 있습니다. 업종 분류만으로 카지노 등 개별 시설 수요를 단정하지 말고, 국적별 업종 소비와 기존 시설 공급·이용률·접근성을 추가 조사할 검토 근거로 삼으세요. 이 순위 신호만으로 시설 부족이나 사업 타당성을 확정하지 마세요. 후보가 없으면 기준에 맞는 지역이 없다는 사실과 기준의 의미를 설명하고 억지로 후보를 추천하지 마세요. ",
        "dispersion": "관광객 분산 검토는 집중 지역에서 인근으로 방문·소비를 연결하는 방식과, 관광자원이 풍부한 원거리로 방문을 유도하는 방식을 구분하세요. 인근은 candidates, 원거리는 distant_candidates의 출발 지역과 목적지만 사용하세요. 원거리는 방문·소비 하위 순위가 아닌 부산명소 수를 우선한 후보입니다. 출발 지역 → 목적지 흐름과 명소 수·순위를 설명하세요. 후보별 transit_access의 명소 수, 버스정류장 500m 이내·도시철도역 1km 이내 명소 개수와 비율을 구체적으로 인용하세요. 직선거리 기반 목적지 주변 접근성이며, 출발지에서 실제 이동시간·환승·배차·운영 여부는 검증하지 않았다고 구분하세요. 교통이나 관광 여건이 좋다고 단정하지 마세요. 비인접은 실제 이동거리와 다르며, 수집된 명소 수만으로 자원 품질이나 수용력을 단정하지 마세요. 후보 구에 관광지가 상대적으로 많으면 관광지 간 연계 코스, 안내·홍보, 대중교통 연결 등 해당 지역으로 방문을 유도할 방안을 검토 제안으로 작성하세요. 자료가 뒷받침하지 않는 효과나 이동 의사를 단정하지 마세요. ",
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
        if not isinstance(year, str) or not re.fullmatch(r"\d{4}", year) or year not in options["complete_years"]:
            raise ValueError(400, "선택한 연도의 1~12월 방문객과 소비 자료를 모두 찾을 수 없습니다.")
        year_months = [f"{year}-{month:02d}" for month in range(1, 13)]
        previous_year = str(int(year) - 1)
        current_start, current_end = f"{year}-01", f"{year}-12"
        if previous_year in options["complete_years"]:
            comparison_start, comparison_end = f"{previous_year}-01", f"{previous_year}-12"
        else:
            comparison_start = comparison_end = None
        month = current_end
        previous = comparison_end
        year_ago = previous
        period_label = f"{year}년 1~12월"
        previous_label = f"{previous_year}년 1~12월" if comparison_start else "비교 자료 없음"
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
    attraction_counts = _tourist_attraction_counts() if purpose in ("infrastructure", "dispersion") else None
    transit_access = _tourist_transit_access()
    attraction_ranks = _rank(attraction_counts) if attraction_counts is not None else {}
    if purpose == "basic" and period_type == "monthly":
        industry_comparison_start = industry_comparison_end = year_ago if year_ago in sales_months else None
    elif purpose == "basic":
        industry_comparison_start, industry_comparison_end = comparison_start, comparison_end
    else:
        industry_comparison_start = industry_comparison_end = None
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
                          "spending_change": _change(current_s, previous_s), "spending_year_change": _change(current_s, year_s),
                          "tourist_attraction_count": attraction_counts.get(code) if attraction_counts is not None else None,
                          "tourist_attraction_rank": attraction_ranks.get(code),
                          "transit_access": transit_access.get(code) if transit_access is not None else None,
                          "industry_spending_changes": _industry_spending_changes(
                              sales_rows, code, current_start, current_end, industry_comparison_start, industry_comparison_end,
                          ) if purpose == "basic" else None})

    adjacency = get_adjacent_districts()
    candidates = _purpose_candidates(purpose, districts, adjacency)
    if purpose == "infrastructure":
        _attach_industry_comparisons(candidates, sales_rows, districts, current_start, current_end)
        _attach_nationality_clusters(candidates, current_start, current_end)
    analysis, analysis_error = _request_analysis(purpose, month, previous, year_ago, candidates, districts, period_type, period_label, previous_label)
    return {
        "period_type": period_type, "year": year, "period_label": period_label,
        "previous_period_label": previous_label, "month": month,
        "previous_month": previous, "year_ago_month": year_ago,
        "purpose": purpose, "purpose_label": PURPOSES[purpose], "rank_rule": candidates["rank_rule"],
        "districts": districts, "adjacency": adjacency, "candidates": candidates,
        "analysis": analysis, "analysis_error": analysis_error,
        "cluster_reference_period": {"start_ym": "2024-01", "end_ym": "2025-12"} if purpose == "infrastructure" else None,
        "data_note": "방문객은 tourist_counts의 외국인 관광객 집계, 소비는 foreign_epay_spending의 외국인 간편결제 소비(천원)입니다. 소비액은 구·군별 총액이며 방문객당 소비가 아닙니다. 관광지 수는 tourism_places의 부산명소 좌표 자료를 구·군 경계에 대조한 개수입니다. 국가 군집은 2024~2025년 자료로 계산하며, 관광지 수와 순위는 수요·시설 부족·정책 효과를 직접 입증하지 않습니다.",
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
