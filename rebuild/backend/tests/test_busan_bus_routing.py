import json
import os
import sys
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import Mock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services import busan_bus_data as data, multimodal_itinerary as routing

BANDS = [{"max_distance_m": 500, "minutes": 5}, {"max_distance_m": 1000, "minutes": 10}, {"max_distance_m": None, "minutes": 20}]


def stop(identifier, lon):
    return {"id": identifier, "name": identifier, "latitude": 35.1, "longitude": lon}


def snapshot():
    stops = {s["id"]: s for s in [stop("A", 129), stop("B", 129.02), stop("C", 129.04)]}
    info = {"lineid": "r1", "buslinenum": "서구2", "bustype": "마을버스", "firsttime": "06:00", "endtime": "22:00", "headwaynorm": "10", "headwayholi": "20"}
    return {"version": 1, "synced_at": datetime.now(timezone.utc).isoformat(), "stops": stops,
            "routes": [{"id": "r1", "name": "서구2", "info": info, "stops": ["A", "B", "C"]}], "excluded_routes": []}


class BusRoutingTests(unittest.TestCase):
    def setUp(self):
        settings = patch.dict(os.environ, {"BUSAN_TRANSFER_PENALTY_MINUTES": "10", "BUSAN_MAX_TRANSFERS": "2"})
        settings.start()
        self.addCleanup(settings.stop)
        self.snapshot = snapshot()
        self.graph = routing.build_network(self.snapshot, ({}, {}, {}), (16, 1.4, 30))
        self.network_patch = patch.object(routing, "routing_network", return_value=self.graph)
        self.network_patch.start()
        self.addCleanup(self.network_patch.stop)

    def plan(self, origin="A", destination="C", time="09:00", weekday="평일"):
        return routing.plan_leg(self.snapshot["stops"][origin], self.snapshot["stops"][destination], time, weekday, BANDS, self.snapshot)

    def test_stays_on_same_bus_without_paying_wait_at_each_stop(self):
        result = self.plan()
        rides = [s for s in result["journey"] if s["kind"] == "bus"]
        self.assertEqual(result["mode"], "bus")
        self.assertTrue(result["bus_estimated"])
        self.assertEqual(len(rides), 1)
        self.assertEqual((rides[0]["from_name"], rides[0]["to_name"]), ("A", "C"))
        self.assertEqual(rides[0]["wait_estimate_minutes"], 5)
        self.assertEqual(rides[0]["departure_time"], "09:05")
        self.assertEqual(result["arrival_minute"], 9 * 60 + 5 + rides[0]["minutes"])

    def test_route_is_directed_and_never_reversed_implicitly(self):
        self.assertIsNone(self.plan("C", "A"))

    def test_service_is_not_offered_after_last_bus(self):
        self.assertIsNone(self.plan(time="23:00"))

    def test_holiday_uses_holiday_headway(self):
        result = self.plan(weekday="공휴일")
        self.assertEqual(result["journey"][0]["wait_estimate_minutes"], 10)

    def test_bus_to_subway_interchange_catches_train_that_walk_cannot(self):
        stations = {"S": {**stop("S", 129.02), "line_id": "L1"}, "D": {**stop("D", 129.07), "line_id": "L1"}}
        key = ("L1", "D", "평일", "train")
        trips = {"S": {key: {"departure": "09:18"}}, "D": {key: {"arrival": "09:40"}}}
        edges = {"S": [{"kind": "rail", "to": "D", "trips_by_day": {"평일": [key]}}]}
        network = routing.build_network(self.snapshot, (stations, edges, trips), (16, 1.4, 30))
        with patch.object(routing, "routing_network", return_value=network):
            result = routing.plan_leg(self.snapshot["stops"]["A"], stations["D"], "09:00", "평일", BANDS, self.snapshot)
        self.assertEqual(result["mode"], "mixed")
        self.assertEqual([s["kind"] for s in result["journey"] if s["kind"] != "walk"], ["bus", "rail"])
        self.assertEqual(result["arrival_time"], "09:40")

    def test_unknown_operating_hours_are_not_treated_as_24_hour_service(self):
        self.snapshot["routes"][0]["info"]["firsttime"] = ""
        graph = routing.build_network(self.snapshot, ({}, {}, {}), (16, 1.4, 30))
        with patch.object(routing, "routing_network", return_value=graph):
            self.assertIsNone(self.plan())

    def test_missing_headway_is_not_invented(self):
        self.snapshot["routes"][0]["info"].pop("headwaynorm")
        self.assertIsNone(self.plan())

    def competing_bus_routes(self, direct_minutes):
        content = snapshot()
        base = content["routes"][0]["info"]
        content["routes"] = [
            {"id": "direct", "name": "직행", "info": {**base, "headwaynorm": "2"}, "stops": ["A", "C"]},
            {"id": "first", "name": "환승 전", "info": {**base, "headwaynorm": "2"}, "stops": ["A", "B"]},
            {"id": "second", "name": "환승 후", "info": {**base, "headwaynorm": "2"}, "stops": ["B", "C"]},
        ]
        graph = routing.build_network(content, ({}, {}, {}), (16, 1.4, 30))
        for edges in graph[1].values():
            for edge in edges:
                if edge["kind"] == "bus":
                    edge["minutes"] = direct_minutes if edge["route_id"] == "direct" else 8
        return content, graph

    def test_prefers_direct_bus_when_transfer_saves_only_eight_minutes(self):
        content, graph = self.competing_bus_routes(25)
        with patch.object(routing, "routing_network", return_value=graph):
            result = self.plan()
        rides = [s for s in result["journey"] if s["kind"] == "bus"]
        self.assertEqual([s["route_name"] for s in rides], ["직행"])
        self.assertEqual(result["transfer_count"], 0)
        self.assertEqual(result["arrival_time"], "09:26")

    def test_allows_transfer_when_it_saves_substantial_time_without_inflating_clock(self):
        content, graph = self.competing_bus_routes(45)
        with patch.object(routing, "routing_network", return_value=graph):
            result = self.plan()
        rides = [s for s in result["journey"] if s["kind"] == "bus"]
        self.assertEqual([s["route_name"] for s in rides], ["환승 전", "환승 후"])
        self.assertEqual(result["transfer_count"], 1)
        self.assertEqual(result["arrival_time"], "09:18")

    def test_transfer_limit_can_require_direct_route(self):
        content, graph = self.competing_bus_routes(45)
        with patch.object(routing, "routing_network", return_value=graph), patch.dict(os.environ, {"BUSAN_MAX_TRANSFERS": "0"}):
            result = self.plan()
        self.assertEqual(result["transfer_count"], 0)
        self.assertEqual(result["arrival_time"], "09:46")

    def test_default_preference_keeps_direct_route_when_transfer_saves_thirteen_minutes(self):
        content, graph = self.competing_bus_routes(30)
        with patch.object(routing, "routing_network", return_value=graph), patch.dict(os.environ, {"BUSAN_TRANSFER_PENALTY_MINUTES": "15"}):
            result = self.plan()
        self.assertEqual(result["transfer_count"], 0)
        self.assertEqual(result["arrival_time"], "09:31")

    def test_stays_on_same_train_when_another_train_arrives_two_minutes_earlier(self):
        stations = {name: {**stop(name, lon), "line_id": "L1"} for name, lon in [("S", 129), ("M", 129.03), ("D", 129.06)]}
        through = ("L1", "D", "평일", "through")
        other = ("L1", "D", "평일", "other")
        trips = {"S": {through: {"departure": "09:00"}},
                 "M": {through: {"arrival": "09:10", "departure": "09:10"}, other: {"departure": "09:10"}},
                 "D": {through: {"arrival": "09:22"}, other: {"arrival": "09:20"}}}
        edges = {"S": [{"kind": "rail", "to": "M", "trips_by_day": {"평일": [through]}}],
                 "M": [{"kind": "rail", "to": "D", "trips_by_day": {"평일": [through, other]}}]}
        graph = routing.build_network({"routes": [], "stops": {}}, (stations, edges, trips), (16, 1.4, 30))
        with patch.object(routing, "routing_network", return_value=graph):
            result = routing.plan_leg(stations["S"], stations["D"], "09:00", "평일", BANDS, self.snapshot)
        self.assertEqual(result["transfer_count"], 0)
        self.assertEqual(result["arrival_time"], "09:22")
        self.assertEqual(len(result["journey"]), 1)
        self.assertEqual(result["journey"][0]["train_no"], "through")
        self.assertEqual(result["journey"][0]["stop_count"], 2)

    def test_rail_display_separates_boarding_wait_and_ride_duration(self):
        stations = {name: {**stop(name, lon), "line_id": "L1"} for name, lon in [("S", 129), ("D", 129.04)]}
        key = ("L1", "D", "평일", "train")
        trips = {"S": {key: {"arrival": "09:04", "departure": "09:05"}}, "D": {key: {"arrival": "09:10"}}}
        edges = {"S": [{"kind": "rail", "to": "D", "trips_by_day": {"평일": [key]}}]}
        graph = routing.build_network({"routes": [], "stops": {}}, (stations, edges, trips), (16, 1.4, 30))
        with patch.object(routing, "routing_network", return_value=graph):
            result = routing.plan_leg(stations["S"], stations["D"], "09:00", "평일", BANDS, self.snapshot)
        ride = result["journey"][0]
        self.assertEqual(ride["departure_time"], "09:05")
        self.assertEqual(ride["arrival_time"], "09:10")
        self.assertEqual(ride["wait_minutes"], 5)
        self.assertEqual(ride["minutes"], 5)


class BusDataTests(unittest.TestCase):
    def test_encoded_key_is_decoded_once_and_api_errors_do_not_expose_it(self):
        response = Mock(content=b'<response><header><resultCode>30</resultCode></header></response>')
        with patch.object(data.requests, "get", return_value=response) as get, patch.object(data.time, "sleep"):
            with self.assertRaises(data.BusAPIError) as error:
                data.api_items("busInfo", "secret%2Bkey%3D")
        self.assertEqual(get.call_args.kwargs["params"]["serviceKey"], "secret+key=")
        self.assertNotIn("secret", str(error.exception))

    def test_uses_stop_master_not_vehicle_gps_and_preserves_both_directions(self):
        stops = [{"bstopid": "a", "bstopnm": "A", "gpsx": "129", "gpsy": "35.1", "arsno": "00001"},
                 {"bstopid": "b", "bstopnm": "B", "gpsx": "129.02", "gpsy": "35.1", "arsno": "00002"}]
        rows = [{"bstopidx": "1", "nodeid": "a", "lin": "130", "lat": "36"},
                {"bstopidx": "2", "nodeid": "b"}, {"bstopidx": "3", "nodeid": "a"}]
        result = data.normalize_snapshot(stops, [({"lineid": "r", "buslinenum": "2"}, rows)])
        self.assertEqual(result["stops"]["a"]["longitude"], 129)
        self.assertEqual(result["routes"][0]["stops"], ["a", "b", "a"])
        broken = [*rows, {"bstopidx": "4", "nodeid": "missing"}]
        result = data.normalize_snapshot(stops, [({"lineid": "r1"}, rows), ({"lineid": "r2", "buslinenum": "bad"}, broken)])
        self.assertEqual(result["excluded_routes"], ["bad"])

    def test_stale_snapshot_is_reported_and_not_used(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "bus.json"
            content = snapshot()
            content["synced_at"] = (datetime.now(timezone.utc) - timedelta(days=8)).isoformat()
            path.write_text(json.dumps(content))
            with patch.object(data, "snapshot_path", return_value=path), patch.object(data, "_refresh_in_background"):
                self.assertEqual(data.routing_snapshot(), (None, "stale"))

    def test_sync_failure_leaves_previous_snapshot_intact(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "bus.json"
            path.write_text("previous")
            with patch.object(data, "snapshot_path", return_value=path), patch.object(data, "api_items", side_effect=data.BusAPIError("unavailable")):
                with self.assertRaises(data.BusAPIError):
                    data.sync_snapshot("hidden")
            self.assertEqual(path.read_text(), "previous")

    def test_headway_ranges_and_zero_values(self):
        self.assertEqual(data.headway_minutes({"headwaynorm": "20~25"}, "평일", 600), 25)
        self.assertIsNone(data.headway_minutes({"headwaynorm": "0"}, "평일", 600))


if __name__ == "__main__":
    unittest.main()
