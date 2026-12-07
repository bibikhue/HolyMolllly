"""Address lookup and time-aware itinerary routing on Busan's subway timetable."""

from __future__ import annotations

import json
import math
import os
import threading
import time
from functools import lru_cache
from heapq import heappop, heappush
from pathlib import Path

import requests


GEOJSON_PATH = (
    Path(__file__).resolve().parents[2]
    / "frontend"
    / "src"
    / "components"
    / "public_TransPort"
    / "busan_train_v7.geojson"
)
GEOCODER_URL = os.getenv(
    "BUSAN_GEOCODER_URL", "https://nominatim.openstreetmap.org/search"
).strip()
GEOCODER_USER_AGENT = os.getenv(
    "BUSAN_GEOCODER_USER_AGENT",
    "HolyMollllyBusanTourismDashboard/1.0 (http://54.253.247.179)",
).strip()
SUBWAY_TIMETABLE_REFERENCE_DATE = "2026-07-22"

_geocode_lock = threading.Lock()
_geocode_cache: dict[str, dict] = {}
_last_geocode_at = 0.0


def geocode_address(address: str) -> dict:
    """Resolve a user-entered Korean address, caching and throttling public lookups."""
    global _last_geocode_at
    query = " ".join((address or "").split())
    if len(query) < 3:
        raise ValueError(422, "주소를 3자 이상 입력해 주세요.")
    cache_key = query.casefold()
    if cache_key in _geocode_cache:
        return _geocode_cache[cache_key]

    with _geocode_lock:
        if cache_key in _geocode_cache:
            return _geocode_cache[cache_key]
        wait_seconds = 1.05 - (time.monotonic() - _last_geocode_at)
        if wait_seconds > 0:
            time.sleep(wait_seconds)
        try:
            response = requests.get(
                GEOCODER_URL,
                params={"q": query, "format": "jsonv2", "limit": 1, "countrycodes": "kr"},
                headers={"User-Agent": GEOCODER_USER_AGENT},
                timeout=12,
            )
            response.raise_for_status()
            results = response.json()
        except requests.RequestException as error:
            raise ValueError(503, "주소 검색 서비스에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.") from error
        except (ValueError, TypeError) as error:
            raise ValueError(503, "주소 검색 결과를 읽지 못했습니다.") from error
        finally:
            _last_geocode_at = time.monotonic()

        if not results:
            raise ValueError(404, f"주소를 찾지 못했습니다: {query}")
        result = results[0]
        resolved = {
            "query": query,
            "display_name": result.get("display_name", query),
            "latitude": float(result["lat"]),
            "longitude": float(result["lon"]),
            "attribution": "© OpenStreetMap contributors",
        }
        _geocode_cache[cache_key] = resolved
        return resolved


@lru_cache(maxsize=1)
def _network() -> tuple[dict, dict, dict]:
    if not GEOJSON_PATH.is_file():
        raise ValueError(503, "지하철 시간표 GeoJSON을 찾지 못했습니다.")
    try:
        data = json.loads(GEOJSON_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise ValueError(503, "지하철 시간표 GeoJSON을 읽지 못했습니다.") from error

    stations = {}
    adjacency: dict[str, list[dict]] = {}
    trips: dict[str, dict[tuple, dict]] = {}
    for feature in data.get("features", []):
        properties = feature.get("properties", {})
        if properties.get("feat_type") != "node" or feature.get("geometry", {}).get("type") != "Point":
            continue
        if properties.get("line_id") not in {"L1", "L2", "L3", "L4"}:
            continue
        node_id = properties.get("node_id")
        if not node_id:
            continue
        longitude, latitude = feature["geometry"]["coordinates"]
        stations[node_id] = {
            "id": node_id,
            "name": properties.get("stn_name", node_id),
            "line_id": properties.get("line_id"),
            "latitude": float(latitude),
            "longitude": float(longitude),
        }
        node_trips = trips.setdefault(node_id, {})
        for destination, weekdays in properties.get("timetable", {}).items():
            for weekday, entries in weekdays.items():
                for entry in entries:
                    if len(entry) < 3:
                        continue
                    train_no, arrival, departure = entry[:3]
                    key = (properties.get("line_id"), destination, weekday, str(train_no))
                    node_trips[key] = {"arrival": arrival, "departure": departure}

        # The source labels the shared Sunday/holiday service as 공휴일 on
        # lines 1–3 and 일요일 on line 4. Preserve explicit calendars if both exist.
        service_days = {key[2] for key in node_trips}
        for key, timings in list(node_trips.items()):
            alias = {"공휴일": "일요일", "일요일": "공휴일"}.get(key[2])
            if alias and alias not in service_days:
                node_trips[(key[0], key[1], alias, key[3])] = timings

    for feature in data.get("features", []):
        properties = feature.get("properties", {})
        if properties.get("feat_type") != "link":
            continue
        source = properties.get("from_node")
        target = properties.get("to_node")
        if source not in stations or target not in stations:
            continue
        link_type = properties.get("link_type", "RAIL")
        length = float(properties.get("length_m") or 0)
        edge = {"to": target, "kind": "transfer" if link_type == "TRANSFER" else "rail", "distance_m": length}
        adjacency.setdefault(source, []).append(edge)
        if properties.get("bidir", 0):
            adjacency.setdefault(target, []).append({**edge, "to": source})

    # Pre-index shared train runs per adjacent station and service-day. Routing
    # requests then inspect only feasible trips instead of rebuilding key sets.
    for source, edges in adjacency.items():
        source_trips = trips.get(source, {})
        for edge in edges:
            if edge["kind"] != "rail":
                continue
            shared = source_trips.keys() & trips.get(edge["to"], {}).keys()
            by_day: dict[str, list[tuple]] = {}
            for key in shared:
                by_day.setdefault(key[2], []).append(key)
            edge["trips_by_day"] = by_day

    return stations, adjacency, trips


def _minutes(value: str) -> int | None:
    if not value or ":" not in value:
        return None
    try:
        hour, minute = (int(part) for part in value.split(":", 1))
    except (TypeError, ValueError):
        return None
    if not (0 <= hour <= 23 and 0 <= minute <= 59):
        return None
    return hour * 60 + minute


def _format_time(value: int) -> str:
    day = value // 1440
    clock = value % 1440
    return f"{clock // 60:02d}:{clock % 60:02d}" + (f" (+{day}일)" if day else "")


def _distance_m(first: dict, second: dict) -> float:
    radius = 6_371_000
    lat1 = math.radians(first["latitude"])
    lat2 = math.radians(second["latitude"])
    delta_lat = lat2 - lat1
    delta_lon = math.radians(second["longitude"] - first["longitude"])
    value = math.sin(delta_lat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(delta_lon / 2) ** 2
    return 2 * radius * math.asin(math.sqrt(value))


def _walk_minutes(distance_m: float, bands: list[dict]) -> int:
    if distance_m <= 1:
        return 0
    for band in sorted(bands, key=lambda item: float("inf") if item.get("max_distance_m") is None else item["max_distance_m"]):
        maximum = band.get("max_distance_m")
        if maximum is None or distance_m <= maximum:
            return int(band["minutes"])
    raise ValueError(422, "도보 거리 구간에 포함되지 않는 거리가 있습니다. 마지막 구간의 상한을 비워 두세요.")


def _nearest_stations(point: dict, stations: dict, count: int = 1) -> list[tuple[dict, float]]:
    ranked = sorted(
        ((station, _distance_m(point, station)) for station in stations.values()),
        key=lambda item: item[1],
    )
    return ranked[:count]


def _station_candidates(point: dict, stations: dict) -> list[tuple[dict, float]]:
    ranked = _nearest_stations(point, stations, count=6)
    if not ranked:
        return []
    # Keep the closest station even in outlying areas, without treating every
    # distant station as a 20-minute walk when the final walking band is open.
    radius = max(1500, ranked[0][1])
    return [item for item in ranked if item[1] <= radius]


def _earliest_train_step(
    current_id: str,
    next_id: str,
    current_time: int,
    weekday: str,
    trips: dict,
    trip_keys: list[tuple],
) -> dict | None:
    current_trips = trips.get(current_id, {})
    next_trips = trips.get(next_id, {})
    best = None
    for key in trip_keys:
        _line, destination, service_day, train_no = key
        if service_day != weekday:
            continue
        departure = _minutes(current_trips[key].get("departure", ""))
        arrival = _minutes(next_trips[key].get("arrival", ""))
        if departure is None or arrival is None:
            continue
        ride_minutes = (arrival - departure) % 1440
        if ride_minutes > 30:
            continue
        service_day_offset = current_time // 1440
        departure_at = service_day_offset * 1440 + departure
        if departure_at < current_time:
            departure_at += 1440
        arrival_at = departure_at + ride_minutes
        candidate = {
            "kind": "rail",
            "from_node": current_id,
            "to_node": next_id,
            "destination": destination,
            "train_no": train_no,
            "departure_minute": departure_at,
            "arrival_minute": arrival_at,
            "wait_minutes": departure_at - current_time,
        }
        if best is None or candidate["arrival_minute"] < best["arrival_minute"]:
            best = candidate
    return best


def _transit_route(
    start_id: str,
    end_id: str | dict[str, int],
    start_time: int,
    weekday: str,
    stations: dict,
    adjacency: dict,
    trips: dict,
    walk_bands: list[dict],
) -> tuple[int, list[dict]] | None:
    # Search all destination platforms in one pass per origin. Destination
    # walking time participates in the choice of the earliest complete journey.
    destination_walks = {end_id: 0} if isinstance(end_id, str) else end_id
    if isinstance(end_id, str) and start_id == end_id:
        return start_time, []
    heap = [(start_time, start_id)]
    best_time = {start_id: start_time}
    previous = {}
    terminal = None
    best_arrival = float("inf")
    while heap:
        current_time, current_id = heappop(heap)
        if current_time != best_time.get(current_id):
            continue
        if current_time >= best_arrival:
            break
        for edge in adjacency.get(current_id, []):
            next_id = edge["to"]
            if edge["kind"] == "transfer":
                # Choose the actual boarding/alighting platform as a candidate.
                # Entering or leaving a station is not a train interchange.
                if current_id == start_id:
                    continue
                arrival_at = current_time + _walk_minutes(edge["distance_m"], walk_bands)
                step = {
                    "kind": "transfer",
                    "from_node": current_id,
                    "to_node": next_id,
                    "distance_m": round(edge["distance_m"]),
                    "departure_minute": current_time,
                    "arrival_minute": arrival_at,
                }
            else:
                step = _earliest_train_step(
                    current_id, next_id, current_time, weekday, trips,
                    edge.get("trips_by_day", {}).get(weekday, []),
                )
                if step is None:
                    continue
                arrival_at = step["arrival_minute"]
                if next_id in destination_walks and arrival_at + destination_walks[next_id] < best_arrival:
                    best_arrival = arrival_at + destination_walks[next_id]
                    terminal = (current_id, step)
            if arrival_at < best_time.get(next_id, float("inf")):
                best_time[next_id] = arrival_at
                previous[next_id] = (current_id, step)
                heappush(heap, (arrival_at, next_id))

    if terminal is None:
        return None
    cursor, final_step = terminal
    steps = [final_step]
    while cursor != start_id:
        parent, step = previous[cursor]
        steps.append(step)
        cursor = parent
    steps.reverse()
    return final_step["arrival_minute"], steps


def _subway_leg(start: dict, end: dict, start_time: str, weekday: str, walk_bands: list[dict]) -> dict:
    """Find a subway route and apply configurable walking-time estimates."""
    stations, adjacency, trips = _network()
    start_minute = start_time if isinstance(start_time, int) else _minutes(start_time)
    if start_minute is None:
        raise ValueError(422, "출발 시각은 HH:MM 형식이어야 합니다.")
    origins = _station_candidates(start, stations)
    destinations = _station_candidates(end, stations)
    destination_by_id = {station["id"]: (station, distance) for station, distance in destinations}
    destination_walks = {station["id"]: _walk_minutes(distance, walk_bands) for station, distance in destinations}
    candidates = []
    for origin, origin_distance in origins:
        origin_walk = _walk_minutes(origin_distance, walk_bands)
        route = _transit_route(
            origin["id"], destination_walks, start_minute + origin_walk,
            weekday, stations, adjacency, trips, walk_bands,
        )
        if route is None:
            continue
        rail_arrival, rail_steps = route
        destination, destination_distance = destination_by_id[rail_steps[-1]["to_node"]]
        end_walk = destination_walks[destination["id"]]
        arrival = rail_arrival + end_walk
        candidates.append((arrival, origin, origin_distance, destination, destination_distance, rail_steps, origin_walk, end_walk, rail_arrival))
    direct_distance = _distance_m(start, end)
    direct_walk = _walk_minutes(direct_distance, walk_bands) if direct_distance <= 1000 else None
    if direct_walk is not None and (not candidates or start_minute + direct_walk <= min(item[0] for item in candidates)):
        return {
            "mode": "walk",
            "distance_m": round(direct_distance),
            "walk_estimate_minutes": direct_walk,
            "departure_time": _format_time(start_minute),
            "arrival_time": _format_time(start_minute + direct_walk),
            "arrival_minute": start_minute + direct_walk,
            "transfers": [],
            "rides": [],
        }
    if not candidates:
        raise ValueError(422, f"{weekday} 시간표에서 연결 가능한 지하철 경로를 찾지 못했습니다.")
    candidates.sort(key=lambda item: (item[0], sum(step["kind"] == "transfer" for step in item[5]), item[2] + item[4]))
    arrival, origin, origin_distance, destination, destination_distance, rail_steps, origin_walk, end_walk, rail_arrival = candidates[0]
    steps = []
    for item in rail_steps:
        if item["kind"] == "rail":
            steps.append({
                **item,
                "from_name": stations[item["from_node"]]["name"],
                "to_name": stations[item["to_node"]]["name"],
                "departure_time": _format_time(item["departure_minute"]),
                "arrival_time": _format_time(item["arrival_minute"]),
            })
        else:
            steps.append({
                **item,
                "from_name": stations[item["from_node"]]["name"],
                "to_name": stations[item["to_node"]]["name"],
                "minutes": item["arrival_minute"] - item["departure_minute"],
            })
    rail_steps_only = [step for step in steps if step["kind"] == "rail"]
    rides = []
    for step in steps:
        if step["kind"] != "rail":
            continue
        line = stations[step["from_node"]]["line_id"]
        if rides and rides[-1]["train_no"] == step["train_no"] and rides[-1]["line_id"] == line and rides[-1]["to_node"] == step["from_node"]:
            rides[-1].update(to_node=step["to_node"], to_name=step["to_name"], arrival_time=step["arrival_time"], arrival_minute=step["arrival_minute"])
        else:
            rides.append({**step, "line_id": line})
    transfers = []
    for index, step in enumerate(steps):
        if step["kind"] != "transfer":
            continue
        previous_rail = next((item for item in reversed(steps[:index]) if item["kind"] == "rail"), None)
        next_rail = next((item for item in steps[index + 1:] if item["kind"] == "rail"), None)
        transfers.append({
            "from_name": step["from_name"],
            "to_name": step["to_name"],
            "from_line": stations[step["from_node"]]["line_id"],
            "to_line": stations[step["to_node"]]["line_id"],
            "arrival_time": previous_rail["arrival_time"] if previous_rail else "",
            "departure_time": next_rail["departure_time"] if next_rail else "",
            "minutes": step["minutes"],
        })
    departure = rail_steps_only[0] if rail_steps_only else None
    terminal = rail_steps_only[-1] if rail_steps_only else None
    return {
        "mode": "subway",
        "rides": rides,
        "start_station": origin["name"],
        "end_station": destination["name"],
        "start_station_distance_m": round(origin_distance),
        "end_station_distance_m": round(destination_distance),
        "start_walk_estimate_minutes": origin_walk,
        "end_walk_estimate_minutes": end_walk,
        "departure_time": departure["departure_time"] if departure else _format_time(start_minute),
        "arrival_time": _format_time(arrival),
        "arrival_minute": arrival,
        "train_arrival_time": terminal["arrival_time"] if terminal else _format_time(rail_arrival),
        "transfers": transfers,
    }


def plan_leg(start: dict, end: dict, start_time: str, weekday: str, walk_bands: list[dict]) -> dict:
    from services import busan_bus_data, multimodal_itinerary

    snapshot, _ = busan_bus_data.routing_snapshot()
    if snapshot is not None:
        result = multimodal_itinerary.plan_leg(start, end, start_time, weekday, walk_bands, snapshot)
        if result is not None:
            return result
    return _subway_leg(start, end, start_time, weekday, walk_bands)


def _resolve_location(location: dict) -> dict:
    latitude = location.get("latitude")
    longitude = location.get("longitude")
    if latitude is not None and longitude is not None:
        return {
            "label": location.get("name") or location.get("address") or "장소",
            "latitude": float(latitude),
            "longitude": float(longitude),
            "resolved_address": location.get("address", ""),
        }
    resolved = geocode_address(location.get("address") or location.get("name", ""))
    return {
        "label": location.get("name") or location.get("address") or "장소",
        "latitude": resolved["latitude"],
        "longitude": resolved["longitude"],
        "resolved_address": resolved["display_name"],
    }


def plan_days(days: list[dict], walk_bands: list[dict]) -> dict:
    if not days:
        raise ValueError(422, "하루 이상의 일정을 입력해 주세요.")
    if not walk_bands:
        raise ValueError(422, "도보 거리별 추정 시간을 입력해 주세요.")
    results = []
    for day_number, day in enumerate(days, start=1):
        locations = [day["start"], *day.get("stops", []), day["end"]]
        resolved = [_resolve_location(location) for location in locations]
        current_time = day["start_time"]
        segments = []
        arrival_minute = None
        for index, (start, end) in enumerate(zip(resolved, resolved[1:])):
            leg = plan_leg(start, end, current_time, day["service_day"], walk_bands)
            segments.append({"from": start["label"], "to": end["label"], **leg})
            arrival_minute = leg["arrival_minute"]
            current_time = arrival_minute
            if index < len(day.get("stops", [])):
                dwell = int(day["stops"][index].get("visit_minutes", 0))
                arrival_minute += dwell
                current_time = arrival_minute

        deadline = _minutes(day["arrival_by"])
        start_minute = _minutes(day["start_time"])
        if deadline is not None and start_minute is not None and deadline < start_minute:
            deadline += 1440
        actual_arrival = arrival_minute if arrival_minute is not None else (start_minute or 0)
        free_minutes = max(0, deadline - actual_arrival) if deadline is not None else 0
        results.append({
            "day": day_number,
            "date": day.get("date", ""),
            "service_day": day["service_day"],
            "arrival_time": _format_time(actual_arrival),
            "arrival_by": day["arrival_by"],
            "on_time": deadline is None or actual_arrival <= deadline,
            "free_minutes": free_minutes,
            "segments": segments,
            "resolved_locations": resolved,
        })
    from services import busan_bus_data
    snapshot, bus_status = busan_bus_data.routing_snapshot()
    return {
        "days": results,
        "attribution": "© OpenStreetMap contributors" + (" · 부산광역시 버스정보시스템" if snapshot else ""),
        "bus_routing": {"status": bus_status, "synced_at": snapshot["synced_at"] if snapshot else None,
                        "route_count": len(snapshot["routes"]) if snapshot else 0,
                        "excluded_routes": snapshot.get("excluded_routes", []) if snapshot else []},
        "subway_timetable": {"reference_date": SUBWAY_TIMETABLE_REFERENCE_DATE, "realtime": False},
    }
