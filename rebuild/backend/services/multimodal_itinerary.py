"""Directed bus/subway routing. Bus operating times are explicitly estimates."""
from __future__ import annotations

import math
import os
import threading
from collections import defaultdict
from heapq import heappop, heappush
from itertools import count

from services import busan_bus_data, transit_itinerary as subway

_cached = None
_cache_lock = threading.Lock()


def _settings():
    values = tuple(float(os.getenv(name, default)) for name, default in (
        ("BUSAN_BUS_SPEED_KMH", "16"), ("BUSAN_BUS_ROAD_FACTOR", "1.4"), ("BUSAN_BUS_STOP_SECONDS", "30")))
    if not (1 <= values[0] <= 80 and 1 <= values[1] <= 5 and 0 <= values[2] <= 300):
        raise ValueError(503, "버스 이동시간 추정 설정을 확인해 주세요.")
    return values


def build_network(snapshot, rail_network, settings):
    rail_nodes, rail_edges, trips = rail_network
    nodes = {key: {**value, "mode": "rail"} for key, value in rail_nodes.items()}
    edges = {key: list(value) for key, value in rail_edges.items()}
    speed, road_factor, dwell = settings
    active_stops = {identifier for route in snapshot["routes"] for identifier in route["stops"]}
    for identifier in active_stops:
        stop = snapshot["stops"][identifier]
        key = f"BUS:{identifier}"
        nodes[key] = {**stop, "id": key, "mode": "bus", "line_id": ""}
    for route in snapshot["routes"]:
        info = route["info"]
        first, last = subway._minutes(info.get("firsttime", "")), subway._minutes(info.get("endtime", ""))
        # A route with unknown operating hours must not run 24 hours by default.
        if first is None or last is None:
            continue
        if last < first:
            last += 1440
        offset = 0
        for index, identifier in enumerate(route["stops"]):
            offboard = f"BUS:{identifier}"
            onboard = f"RUN:{route['id']}:{index}"
            nodes[onboard] = {**nodes[offboard], "id": onboard, "mode": "onboard"}
            metadata = {"route_id": route["id"], "route_name": route["name"], "bus_type": info.get("bustype", "버스")}
            edges.setdefault(offboard, []).append({"kind": "board", "to": onboard, "info": info,
                                                  "first": first + offset, "last": last + offset, **metadata})
            edges.setdefault(onboard, []).append({"kind": "alight", "to": offboard})
            if index + 1 < len(route["stops"]):
                next_stop = nodes[f"BUS:{route['stops'][index + 1]}"]
                distance = subway._distance_m(nodes[offboard], next_stop)
                minutes = max(1, math.ceil(distance * road_factor / (speed * 1000 / 60) + dwell / 60))
                edges[onboard].append({"kind": "bus", "to": f"RUN:{route['id']}:{index + 1}", "minutes": minutes, **metadata})
                offset += minutes

    # Nearby stop pairs and bus/subway interchanges. A spatial grid avoids an
    # all-pairs scan over thousands of stops. Distinct stop IDs retain direction.
    grid = defaultdict(list)
    for key, node in nodes.items():
        if node["mode"] != "onboard":
            grid[(math.floor(node["latitude"] / .004), math.floor(node["longitude"] / .004))].append(key)
    for key, node in nodes.items():
        if node["mode"] == "onboard":
            continue
        cell = (math.floor(node["latitude"] / .004), math.floor(node["longitude"] / .004))
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for other in grid.get((cell[0] + dx, cell[1] + dy), []):
                    if key >= other or (node["mode"] == nodes[other]["mode"] == "rail"):
                        continue
                    distance = subway._distance_m(node, nodes[other])
                    if distance <= 300:
                        edges.setdefault(key, []).append({"kind": "walk", "to": other, "distance_m": distance})
                        edges.setdefault(other, []).append({"kind": "walk", "to": key, "distance_m": distance})
    return nodes, edges, trips


def routing_network(snapshot):
    global _cached
    rail_network = subway._network()
    settings = _settings()
    key = (snapshot["synced_at"], id(rail_network[0]), settings)
    with _cache_lock:
        if _cached is None or _cached[0] != key:
            _cached = (key, build_network(snapshot, rail_network, settings))
        return _cached[1]


def bus_boarding_minute(edge, current_time, weekday):
    interval = busan_bus_data.headway_minutes(edge["info"], weekday, current_time)
    if interval is None:
        return None
    # Half a headway is an expected wait, not a scheduled departure. First and
    # last departures are shifted from the terminus by estimated running time.
    candidates = []
    day = current_time // 1440
    for service_day in (day - 1, day):
        first = service_day * 1440 + edge["first"]
        last = service_day * 1440 + edge["last"]
        if current_time <= last:
            candidates.append(min(last, max(first, current_time + math.ceil(interval / 2))))
    return min(candidates) if candidates else None


def _nearby(point, nodes):
    result = []
    nearby_bus = any(node["mode"] == "bus" and subway._distance_m(point, node) <= 600 for node in nodes.values())
    for mode, limit, radius in (("rail", 6, 1500), ("bus", 8, 600)):
        ranked = sorted(((key, subway._distance_m(point, node)) for key, node in nodes.items() if node["mode"] == mode), key=lambda item: item[1])
        if mode == "rail" and ranked:
            # Where buses serve the place, do not replace the last bus with a
            # long station access walk under the open-ended 20-minute band.
            radius = 1000 if nearby_bus else max(radius, ranked[0][1])
        result.extend((key, distance) for key, distance in ranked[:limit] if distance <= radius)
    return result


def plan_leg(start, end, start_time, weekday, walk_bands, snapshot):
    nodes, edges, trips = routing_network(snapshot)
    start_minute = start_time if isinstance(start_time, int) else subway._minutes(start_time)
    if start_minute is None:
        raise ValueError(422, "출발 시각은 HH:MM 형식이어야 합니다.")
    targets = {key: (subway._walk_minutes(distance, walk_bands), distance) for key, distance in _nearby(end, nodes)}
    # Search by comfort-adjusted cost, while keeping actual clock times separate.
    # Transfer count is part of the state: a slightly later direct journey must
    # remain available alongside a faster journey that has used its transfers.
    penalty = int(os.getenv("BUSAN_TRANSFER_PENALTY_MINUTES", "15"))
    max_transfers = int(os.getenv("BUSAN_MAX_TRANSFERS", "2"))
    if not (0 <= penalty <= 60 and 0 <= max_transfers <= 4):
        raise ValueError(503, "환승 경로 설정을 확인해 주세요.")
    heap, best, previous = [], {}, {}
    serial = count()
    for key, distance in _nearby(start, nodes):
        minutes = subway._walk_minutes(distance, walk_bands)
        state = (key, True, False, None, 0)  # node, walked, ridden, vehicle, transfers
        arrival = start_minute + minutes
        label = (arrival, minutes, distance)
        best[state] = label
        previous[state] = (None, {"kind": "walk", "from_name": start.get("label", "출발지"), "to_name": nodes[key]["name"],
                                 "distance_m": round(distance), "departure_minute": start_minute, "arrival_minute": arrival})
        heappush(heap, (arrival, 0, minutes, distance, next(serial), state))
    best_arrival, terminal = float("inf"), None
    best_choice = (float("inf"), float("inf"), float("inf"), float("inf"))
    while heap:
        cost, transfers, walked_minutes, walked_distance, _, state = heappop(heap)
        current_time = cost - penalty * transfers
        if best.get(state) != (current_time, walked_minutes, walked_distance):
            continue
        if cost > best_choice[0]:
            break
        key, walked, ridden, vehicle, _ = state
        if key in targets and ridden:
            arrival = current_time + targets[key][0]
            choice = (arrival + penalty * transfers, transfers,
                      walked_minutes + targets[key][0], walked_distance + targets[key][1])
            if choice < best_choice:
                best_arrival, terminal, best_choice = arrival, state, choice
        for edge in edges.get(key, []):
            kind, target = edge["kind"], edge["to"]
            next_walked, next_ridden = walked, ridden
            next_vehicle, next_transfers = vehicle, transfers
            next_walk_minutes, next_walk_distance = walked_minutes, walked_distance
            options = None
            if kind in {"walk", "transfer"}:
                # Prevent chaining short walks into an unbounded walking route.
                if walked:
                    continue
                minutes = subway._walk_minutes(edge["distance_m"], walk_bands)
                arrival = current_time + minutes
                next_walked = True
                next_walk_minutes += minutes
                next_walk_distance += edge["distance_m"]
                step = {"kind": "walk", "distance_m": round(edge["distance_m"])}
            elif kind == "board":
                arrival = bus_boarding_minute(edge, current_time, weekday)
                if arrival is None:
                    continue
                next_vehicle = ("bus", edge["route_id"])
                next_transfers += int(ridden)
                step = {"kind": "wait", "route_name": edge["route_name"]}
            elif kind == "alight":
                arrival = current_time
                step = {"kind": "alight"}
            elif kind == "bus":
                arrival = current_time + edge["minutes"]
                next_walked, next_ridden = False, True
                step = {"kind": "bus", "route_id": edge["route_id"], "route_name": edge["route_name"], "bus_type": edge["bus_type"], "estimated": True}
            else:
                keys = edge.get("trips_by_day", {}).get(weekday, [])
                train = subway._earliest_train_step(key, target, current_time, weekday, trips, keys)
                trains = [train] if train is not None else []
                if vehicle and vehicle[0] == "rail":
                    continuation = (vehicle[1], vehicle[3], weekday, vehicle[2])
                    if continuation in keys:
                        same_train = subway._earliest_train_step(key, target, current_time, weekday, trips, [continuation])
                        if same_train is not None and same_train not in trains:
                            trains.append(same_train)
                options = []
                for train in trains:
                    next_vehicle = ("rail", nodes[key]["line_id"], train["train_no"], train["destination"])
                    next_transfers = transfers + int(ridden and next_vehicle != vehicle)
                    step = {**train, "line_id": nodes[key]["line_id"], "stop_count": 1}
                    options.append((step, train["arrival_minute"], False, True, next_vehicle, next_transfers))
            if options is None:
                options = [(step, arrival, next_walked, next_ridden, next_vehicle, next_transfers)]
            for step, arrival, next_walked, next_ridden, next_vehicle, next_transfers in options:
                if next_transfers > max_transfers:
                    continue
                step.update(from_name=nodes[key]["name"], to_name=nodes[target]["name"],
                            from_node=key, to_node=target, arrival_minute=arrival)
                step.setdefault("departure_minute", current_time)
                next_state = (target, next_walked, next_ridden, next_vehicle, next_transfers)
                label = (arrival, next_walk_minutes, next_walk_distance)
                if label < best.get(next_state, (float("inf"), float("inf"), float("inf"))):
                    best[next_state] = label
                    previous[next_state] = (state, step)
                    heappush(heap, (arrival + penalty * next_transfers, next_transfers,
                                    next_walk_minutes, next_walk_distance, next(serial), next_state))

    distance = subway._distance_m(start, end)
    direct_walk = subway._walk_minutes(distance, walk_bands) if distance <= 1000 else None
    if direct_walk is not None and start_minute + direct_walk <= best_choice[0]:
        return {"mode": "walk", "distance_m": round(distance), "walk_estimate_minutes": direct_walk,
                "departure_time": subway._format_time(start_minute), "arrival_time": subway._format_time(start_minute + direct_walk),
                "arrival_minute": start_minute + direct_walk, "transfer_count": 0, "rides": [], "transfers": []}
    if terminal is None:
        return None
    steps, cursor = [], terminal
    while cursor is not None:
        parent, step = previous[cursor]
        steps.append(step)
        cursor = parent
    steps.reverse()
    end_key = terminal[0]
    steps.append({"kind": "walk", "from_name": nodes[end_key]["name"], "to_name": end.get("label", "도착지"),
                  "distance_m": round(targets[end_key][1]), "departure_minute": best[terminal][0], "arrival_minute": best_arrival})
    journey, pending_wait = [], 0
    for step in steps:
        kind = step["kind"]
        if kind == "wait":
            pending_wait = step["arrival_minute"] - step["departure_minute"]
            continue
        if kind == "alight":
            # A later reboarding must begin a new bus ride, even on the same line.
            pending_wait = 0
            continue
        if kind == "walk" and step["arrival_minute"] == step["departure_minute"]:
            continue
        run_key = step.get("train_no") if kind == "rail" else step.get("route_id")
        if journey and kind == "walk" and journey[-1]["kind"] == "walk":
            journey[-1].update(to_name=step["to_name"], arrival_minute=step["arrival_minute"],
                               distance_m=journey[-1]["distance_m"] + step["distance_m"])
        elif journey and not pending_wait and kind in {"rail", "bus"} and journey[-1]["kind"] == kind and journey[-1].get("run_key") == run_key and journey[-1].get("to_node") == step.get("from_node"):
            journey[-1].update(to_name=step["to_name"], to_node=step["to_node"], arrival_minute=step["arrival_minute"])
            if kind == "rail":
                journey[-1]["stop_count"] += step["stop_count"]
        else:
            journey.append({**step, "run_key": run_key, "wait_estimate_minutes": pending_wait if kind == "bus" else 0})
        pending_wait = 0
    for step in journey:
        step.update(departure_time=subway._format_time(step["departure_minute"]), arrival_time=subway._format_time(step["arrival_minute"]),
                    minutes=step["arrival_minute"] - step["departure_minute"])
    modes = {step["kind"] for step in journey if step["kind"] in {"bus", "rail"}}
    return {"mode": "mixed" if len(modes) == 2 else "bus" if "bus" in modes else "subway",
            "journey": journey, "bus_estimated": "bus" in modes,
            "departure_time": subway._format_time(start_minute), "arrival_time": subway._format_time(best_arrival),
            "arrival_minute": best_arrival, "transfer_count": terminal[4], "rides": [], "transfers": []}
