import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services import transit_itinerary as transit


BANDS = [
    {"max_distance_m": 500, "minutes": 5},
    {"max_distance_m": 1000, "minutes": 10},
    {"max_distance_m": None, "minutes": 20},
]


def station(identifier, longitude, line="L1"):
    return {"id": identifier, "name": identifier, "line_id": line,
            "latitude": 35.1, "longitude": longitude}


def network(stations, runs, transfers=()):
    adjacency, trips = {}, {identifier: {} for identifier in stations}
    for number, (source, target, departure, arrival) in enumerate(runs):
        key = (stations[source]["line_id"], target, "평일", str(number))
        trips[source][key] = {"departure": departure}
        trips[target][key] = {"arrival": arrival}
        adjacency.setdefault(source, []).append({
            "to": target, "kind": "rail", "distance_m": 1000,
            "trips_by_day": {"평일": [key]},
        })
    for source, target in transfers:
        adjacency.setdefault(source, []).append({"to": target, "kind": "transfer", "distance_m": 100})
    return stations, adjacency, trips


class TransitItineraryTests(unittest.TestCase):
    def setUp(self):
        from services import busan_bus_data
        patcher = patch.object(busan_bus_data, "routing_snapshot", return_value=(None, "unavailable"))
        patcher.start()
        self.addCleanup(patcher.stop)

    def test_faster_boarding_station_can_be_farther_away(self):
        stations = {s["id"]: s for s in [station("A", 129), station("B", 129.004), station("D", 129.05)]}
        data = network(stations, [("A", "D", "09:30", "10:00"), ("B", "D", "09:06", "09:15")])
        with patch.object(transit, "_network", return_value=data):
            result = transit.plan_leg(stations["A"], stations["D"], "09:00", "평일", BANDS)
        self.assertEqual(result["start_station"], "B")
        self.assertEqual(result["arrival_time"], "09:15")

    def test_destination_selection_includes_final_walk(self):
        stations = {s["id"]: s for s in [station("A", 129), station("C", 129.046), station("D", 129.05)]}
        data = network(stations, [("A", "C", "09:01", "09:10"), ("A", "D", "09:01", "09:20")])
        with patch.object(transit, "_network", return_value=data):
            result = transit.plan_leg(stations["A"], stations["D"], "09:00", "평일", BANDS)
        self.assertEqual(result["end_station"], "C")
        self.assertEqual(result["arrival_time"], "09:15")
        self.assertEqual(result["end_walk_estimate_minutes"], 5)

    def test_leaving_platform_is_not_a_transfer(self):
        stations = {s["id"]: s for s in [station("A", 129), station("B", 129.05), station("C", 129.0501, "L2")]}
        data = network(stations, [("A", "B", "09:00", "09:10")], [("B", "C")])
        with patch.object(transit, "_network", return_value=data):
            result = transit.plan_leg(stations["A"], stations["C"], "09:00", "평일", BANDS)
        self.assertEqual(result["end_station"], "B")
        self.assertEqual(result["transfers"], [])

    def test_nearby_places_use_direct_walk_without_phantom_train(self):
        stations = {"A": station("A", 129)}
        with patch.object(transit, "_network", return_value=network(stations, [])):
            result = transit.plan_leg(stations["A"], station("nearby", 129.002), "09:00", "평일", BANDS)
        self.assertEqual(result["mode"], "walk")
        self.assertEqual(result["arrival_time"], "09:05")
        self.assertEqual(result["rides"], [])

    def test_disconnected_distant_locations_do_not_get_fake_train(self):
        stations = {"A": station("A", 129), "D": station("D", 129.05)}
        with patch.object(transit, "_network", return_value=network(stations, [])):
            with self.assertRaises(ValueError):
                transit.plan_leg(stations["A"], stations["D"], "09:00", "평일", BANDS)

    def test_remote_station_candidates_do_not_expand_open_walking_band(self):
        stations = {"A": station("A", 129), "D": station("D", 129.1)}
        result = transit._station_candidates(station("origin", 128.97), stations)
        self.assertEqual([item[0]["id"] for item in result], ["A"])

    def test_real_timetable_seomyeon_arrival_does_not_require_transfer(self):
        stations, _, _ = transit._network()
        result = transit.plan_leg(stations["L1_16"], stations["L1_25"], "11:50", "평일", BANDS)
        self.assertEqual(result["transfers"], [])
        self.assertEqual(result["rides"][-1]["line_id"], "L1")
        self.assertEqual(result["train_arrival_time"], result["rides"][-1]["arrival_time"])

    def test_real_timetable_retains_transfer_during_through_journey(self):
        stations, _, _ = transit._network()
        result = transit.plan_leg(stations["L1_16"], stations["L2_03"], "11:50", "평일", BANDS)
        self.assertTrue(result["transfers"])
        self.assertEqual(result["transfers"][0]["from_line"], "L1")
        self.assertEqual(result["transfers"][-1]["to_line"], "L2")
        for transfer in result["transfers"]:
            self.assertTrue(transfer["arrival_time"])
            self.assertTrue(transfer["departure_time"])
        self.assertEqual(result["rides"][0]["line_id"], "L1")
        self.assertEqual(result["rides"][-1]["line_id"], "L2")

    def test_starting_at_transfer_station_uses_boarding_line(self):
        stations, _, _ = transit._network()
        result = transit.plan_leg(stations["L1_25"], stations["L2_03"], "11:50", "평일", BANDS)
        self.assertEqual(result["rides"][0]["line_id"], "L2")
        self.assertEqual(result["transfers"], [])

    def test_walk_leg_preserves_visit_time_in_next_departure(self):
        point = station("A", 129)
        day = {"start": point, "end": point, "stops": [{**point, "visit_minutes": 30}],
               "start_time": "09:00", "arrival_by": "10:00", "service_day": "평일"}
        with patch.object(transit, "_network", return_value=network({"A": point}, [])):
            result = transit.plan_days([day], BANDS)["days"][0]
        self.assertEqual(result["segments"][1]["departure_time"], "09:30")
        self.assertEqual(result["arrival_time"], "09:30")

    def test_busan_to_jagalchi_uses_same_train_and_three_stops(self):
        stations, adjacency, trips = transit._network()
        arrival, steps = transit._transit_route("L1_19", "L1_16", 9 * 60 + 5, "평일", stations, adjacency, trips, BANDS)
        self.assertEqual(arrival, 9 * 60 + 10)
        self.assertEqual(len(steps), 3)
        self.assertEqual({step["train_no"] for step in steps}, {"1065"})
        self.assertEqual(steps[0]["departure_minute"], 9 * 60 + 5)
        self.assertEqual([stations[step["to_node"]]["name"] for step in steps], ["중앙", "남포", "자갈치"])

    def test_sunday_and_public_holiday_services_are_available_on_all_four_lines(self):
        stations, adjacency, trips = transit._network()
        for line in ("L1", "L2", "L3", "L4"):
            source = next(key for key, station in stations.items() if station["line_id"] == line)
            edge = next(edge for edge in adjacency[source] if edge["kind"] == "rail")
            for weekday in ("일요일", "공휴일"):
                keys = edge["trips_by_day"].get(weekday, [])
                self.assertTrue(keys, (line, weekday))
                step = transit._earliest_train_step(source, edge["to"], 9 * 60, weekday, trips, keys)
                self.assertIsNotNone(step, (line, weekday))
                self.assertLess(step["arrival_minute"], 10 * 60, (line, weekday))


if __name__ == "__main__":
    unittest.main()
