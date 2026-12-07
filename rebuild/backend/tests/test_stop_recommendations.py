import copy
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services import stop_recommendations as recommendations


def location(name, longitude, latitude=35.1, **extra):
    return {"name": name, "label": name, "latitude": latitude, "longitude": longitude, **extra}


def travel(origin, destination, departure, weekday, bands):
    minutes = round((abs(origin["longitude"] - destination["longitude"]) + abs(origin["latitude"] - destination["latitude"])) * 1000)
    return {"arrival_minute": departure + minutes}


def itinerary(start_time="09:00", arrival_by="18:00"):
    origin, middle, end = location("A", 129), location("M", 129.02, visit_minutes=10), location("Z", 129.04)
    day = {"date": "2026-12-07", "service_day": "평일", "start_time": start_time,
           "arrival_by": arrival_by, "start": origin, "stops": [middle], "end": end}
    hour, minute = map(int, start_time.split(":"))
    start = hour * 60 + minute
    result = {"resolved_locations": [origin, middle, end],
              "segments": [{"arrival_minute": start + 20}, {"arrival_minute": start + 50}]}
    return day, result


class StopRecommendationTests(unittest.TestCase):
    def setUp(self):
        self.day, self.result = itinerary()
        self.route = patch.object(recommendations.transit, "plan_leg", side_effect=travel)
        self.mock_route = self.route.start()
        self.addCleanup(self.route.stop)

    def rank(self, candidates, **overrides):
        return recommendations.rank_stops({**self.day, **overrides}, self.result, candidates, [], self.result["resolved_locations"])

    def test_inserts_before_existing_stop_and_includes_default_visit(self):
        candidate = location("C", 129.01, visit_minutes=0)
        found = self.rank([candidate])
        self.assertEqual(len(found), 1)
        suggestion = found[0]
        self.assertEqual(suggestion["insert_at"], 0)
        self.assertEqual((suggestion["insert_after"], suggestion["insert_before"]), ("A", "M"))
        self.assertEqual(suggestion["visit_minutes"], 30)
        self.assertEqual(suggestion["additional_travel_minutes"], 0)
        self.assertEqual(suggestion["additional_total_minutes"], 30)
        self.assertEqual(suggestion["arrival_with_stop_time"], "10:20")
        departures = [call.args[2] for call in self.mock_route.call_args_list if call.args[0]["name"] == "C" and call.args[1]["name"] == "M"]
        self.assertIn(9 * 60 + 40, departures)

    def test_rejects_candidate_when_travel_fits_but_visit_does_not(self):
        self.assertEqual(self.rank([location("C", 129.01)], arrival_by="10:10"), [])

    def test_ranks_by_added_travel_instead_of_search_order_or_seasonal_priority(self):
        far = location("Far", 129.01, 35.11, _seasonal_priority=0)
        near = location("Near", 129.01, _seasonal_priority=1)
        found = self.rank([far, near])
        self.assertEqual([item["name"] for item in found], ["Near", "Far"])
        self.assertLess(found[0]["additional_travel_minutes"], found[1]["additional_travel_minutes"])

    def test_rejects_long_detour_even_with_several_hours_free(self):
        self.assertEqual(self.rank([location("Detour", 129.01, 35.12)]), [])

    def test_checks_changed_downstream_train_departure(self):
        def missed_train(origin, destination, departure, weekday, bands):
            if origin["name"] == "M" and destination["name"] == "Z" and departure >= 600:
                return {"arrival_minute": departure + 120}
            return travel(origin, destination, departure, weekday, bands)
        self.mock_route.side_effect = missed_train
        found = self.rank([location("C", 129.01)], arrival_by="11:00")
        self.assertEqual(len(found), 1)
        # Inserting before M misses its train. Inserting after M is still feasible.
        self.assertEqual(found[0]["insert_at"], 1)
        self.assertEqual(found[0]["arrival_with_stop_time"], "10:40")

    def test_skips_candidates_well_outside_the_original_route(self):
        self.assertEqual(self.rank([location("Remote", 129.02, 35.2)]), [])
        self.mock_route.assert_not_called()

    def test_skips_existing_places_by_name_or_coordinates(self):
        found = self.rank([location("M", 129.01), location("Other name", 129.0201)])
        self.assertEqual(found, [])
        self.mock_route.assert_not_called()

    def test_deduplicates_candidates_from_two_sources(self):
        found = self.rank([location("Museum", 129.01, id="theme:1"), location("Museum", 129.0101, id="tourism:2")])
        self.assertEqual(len(found), 1)

    def test_invalid_coordinates_never_reach_the_router(self):
        self.assertEqual(self.rank([{"name": "Missing"}, location("Nan", float("nan")), location("Outside", 10)]), [])
        self.mock_route.assert_not_called()

    def test_unreachable_candidates_do_not_break_recommendations(self):
        self.mock_route.side_effect = ValueError(422, "No route")
        self.assertEqual(self.rank([location("C", 129.01)]), [])

    def test_visit_duration_is_preserved(self):
        found = self.rank([location("C", 129.01, visit_minutes=60)])
        self.assertEqual(found[0]["visit_minutes"], 60)
        self.assertEqual(found[0]["additional_total_minutes"], 60)

    def test_full_itinerary_does_not_offer_an_unaddable_ninth_stop(self):
        self.assertEqual(self.rank([location("C", 129.01)], stops=[self.day["stops"][0]] * 8), [])
        self.mock_route.assert_not_called()

    def test_after_midnight_deadline_uses_absolute_minutes(self):
        self.day, self.result = itinerary("23:00", "00:20")
        found = self.rank([location("C", 129.01)])
        self.assertEqual(found[0]["arrival_with_stop_time"], "00:20 (+1일)")
        self.assertEqual(found[0]["free_minutes_after"], 0)

    def test_limits_results_and_does_not_change_original_inputs(self):
        candidates = [location(f"C{i}", 129 + longitude) for i, longitude in enumerate([.005, .01, .015, .025, .03])]
        before = copy.deepcopy((self.day, self.result, candidates))
        found = self.rank(candidates)
        self.assertEqual(len(found), 3)
        self.assertEqual((self.day, self.result, candidates), before)


if __name__ == "__main__":
    unittest.main()
