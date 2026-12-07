"""Rank nearby extra stops by the time they add to the existing itinerary."""
from __future__ import annotations

import math

from repositories.place_enrichment import normalize_place_name
from services import transit_itinerary as transit

DEFAULT_VISIT_MINUTES = 30
MAX_EXTRA_TRAVEL_MINUTES = 30
MAX_ROUTE_DISTANCE_M = 3000
MAX_CANDIDATES = 8
MAX_INSERTIONS = 2


def _point(value):
    try:
        lat, lon = float(value["latitude"]), float(value["longitude"])
        if math.isfinite(lat) and math.isfinite(lon) and 33 <= lat <= 39 and 124 <= lon <= 132:
            return {**value, "latitude": lat, "longitude": lon}
    except (KeyError, TypeError, ValueError):
        pass
    return None


def _proximity(candidate, origin, destination):
    # Local metre projection for a cheap shortlist, not a claimed walking route.
    scale = 111_195
    longitude_scale = scale * math.cos(math.radians(candidate["latitude"]))
    ax = (origin["longitude"] - candidate["longitude"]) * longitude_scale
    ay = (origin["latitude"] - candidate["latitude"]) * scale
    bx = (destination["longitude"] - candidate["longitude"]) * longitude_scale
    by = (destination["latitude"] - candidate["latitude"]) * scale
    dx, dy = bx - ax, by - ay
    length_squared = dx * dx + dy * dy
    ratio = max(0, min(1, -(ax * dx + ay * dy) / length_squared)) if length_squared else 0
    distance = math.hypot(ax + ratio * dx, ay + ratio * dy)
    detour = max(0, transit._distance_m(origin, candidate) + transit._distance_m(candidate, destination) - transit._distance_m(origin, destination))
    return distance, detour


def _same_place(candidate, existing):
    names = {normalize_place_name(candidate.get(field, "")) for field in ("name", "title")}
    names.discard("")
    for place in existing:
        if names & {normalize_place_name(place.get(field, "")) for field in ("name", "title", "label")}:
            return True
        point = _point(place)
        if point and transit._distance_m(candidate, point) <= 50:
            return True
    return False


def rank_stops(day, result_day, candidates, walk_bands, existing_locations):
    stops = day.get("stops", [])
    if len(stops) >= 8:
        return []
    start = transit._minutes(day["start_time"])
    deadline = transit._minutes(day["arrival_by"])
    if start is None or deadline is None:
        return []
    if deadline < start:
        deadline += 1440
    locations = result_day["resolved_locations"]
    segments = result_day["segments"]
    baseline_arrival = segments[-1]["arrival_minute"]
    if baseline_arrival >= deadline:
        return []

    shortlist, seen = [], list(existing_locations)
    for value in candidates:
        candidate = _point(value)
        if candidate is None or _same_place(candidate, seen):
            continue
        try:
            visit = int(candidate.get("visit_minutes") or DEFAULT_VISIT_MINUTES)
        except (TypeError, ValueError):
            continue
        if not 1 <= visit <= 1440:
            continue
        options = []
        for index, (origin, destination) in enumerate(zip(locations, locations[1:])):
            distance, detour = _proximity(candidate, origin, destination)
            if distance <= MAX_ROUTE_DISTANCE_M:
                options.append((detour, distance, index))
        if options:
            options.sort()
            shortlist.append((options[0][0], options[0][1], candidate.get("_seasonal_priority", 1), candidate, visit, options[:MAX_INSERTIONS]))
            seen.append(candidate)
    shortlist.sort(key=lambda item: item[:3])

    cache = {}

    def route(origin, destination, departure):
        key = (origin["latitude"], origin["longitude"], destination["latitude"], destination["longitude"], departure)
        if key not in cache:
            try:
                cache[key] = transit.plan_leg(origin, destination, departure, day["service_day"], walk_bands)
            except ValueError:
                cache[key] = None
        return cache[key]

    feasible = []
    for _, _, _, candidate, visit, options in shortlist[:MAX_CANDIDATES]:
        best = None
        for detour, distance, insertion in options:
            departure = start if insertion == 0 else segments[insertion - 1]["arrival_minute"] + int(stops[insertion - 1].get("visit_minutes", 0))
            to_candidate = route(locations[insertion], candidate, departure)
            if to_candidate is None:
                continue
            candidate_arrival = to_candidate["arrival_minute"]
            clock = candidate_arrival + visit
            origin = candidate
            # Recalculate every remaining leg, since a visit may miss a train
            # or change the bus waiting time further along the original journey.
            for index in range(insertion, len(segments)):
                if clock > deadline:
                    break
                leg = route(origin, locations[index + 1], clock)
                if leg is None:
                    clock = deadline + 1
                    break
                clock = leg["arrival_minute"]
                origin = locations[index + 1]
                if index < len(stops):
                    clock += int(stops[index].get("visit_minutes", 0))
            extra_travel = clock - baseline_arrival - visit
            if clock > deadline or extra_travel > MAX_EXTRA_TRAVEL_MINUTES:
                continue
            score = (extra_travel, max(0, clock - baseline_arrival), detour, candidate.get("_seasonal_priority", 1))
            suggestion = {key: value for key, value in candidate.items() if not key.startswith("_")}
            suggestion.update(
                visit_minutes=visit, insert_at=insertion,
                insert_after=locations[insertion]["label"], insert_before=locations[insertion + 1]["label"],
                additional_travel_minutes=extra_travel,
                additional_total_minutes=max(0, clock - baseline_arrival),
                arrival_with_stop_time=transit._format_time(clock),
                free_minutes_after=deadline - clock,
            )
            if best is None or score < best[0]:
                best = score, suggestion
        if best:
            feasible.append(best)
    feasible.sort(key=lambda item: item[0])
    return [suggestion for _, suggestion in feasible[:3]]
