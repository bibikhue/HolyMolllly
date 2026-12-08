import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services.dispersion_candidates import destination_access, nearby_destination, resource_destinations


def district(code, attractions, visitors=100, spending=100):
    return {"sgg_cd": code, "name": code, "tourist_attraction_count": attractions,
            "visitors": visitors, "spending": spending,
            "transit_access": {"attraction_count": attractions, "bus_stop_within_500m": attractions, "subway_station_within_1km": 0}}


class ResourceDestinationTests(unittest.TestCase):
    def test_resources_take_priority_over_low_visits_and_spending(self):
        source = district("source", 2, 500, 500)
        scarce = district("scarce", 1, 1, 1)
        rich = district("rich", 30, 600, 600)
        result = resource_destinations([source, scarce, rich], [source], {})
        self.assertEqual(result[0]["district"], rich)
        self.assertEqual(result[0]["source"], source)

    def test_excludes_neighbors_and_other_concentrated_sources(self):
        source = district("source", 2)
        other_source = district("other", 100)
        neighbor = district("neighbor", 90)
        destination = district("destination", 50)
        result = resource_destinations([source, other_source, neighbor, destination],
                                       [source, other_source], {"source": ["neighbor"]})
        self.assertEqual(result[0]["district"], destination)

    def test_no_invented_destination_without_resource_data(self):
        source = district("source", 20)
        for count in (None, 0):
            self.assertEqual(resource_destinations([source, district("missing", count)], [source], {}), [])

    def test_rank_threshold_is_applied_before_destination_selection(self):
        source = district("source", 100)
        neighbor = district("neighbor", 90)
        low = district("low", 1)
        self.assertEqual(resource_destinations([source, neighbor, low], [source],
                                              {"source": ["neighbor"]}, rank_limit=2), [])

    def test_unavailable_visit_or_spending_values_are_not_graphed_as_zero(self):
        source = district("source", 1)
        incomplete = district("missing", 20, visitors=None)
        self.assertEqual(resource_destinations([source, incomplete], [source], {}), [])


class NearbyDestinationTests(unittest.TestCase):
    def test_transport_and_resources_take_priority_over_low_demand_rank(self):
        accessible = district("accessible", 20)
        poorly_served = district("poor", 10)
        poorly_served["transit_access"]["bus_stop_within_500m"] = 1
        candidates = [
            {"district": poorly_served, "visitor_rank": 16, "spending_rank": 16},
            {"district": accessible, "visitor_rank": 9, "spending_rank": 9},
        ]
        self.assertEqual(nearby_destination(candidates)["district"], accessible)

    def test_no_candidates_without_documented_resources_or_access(self):
        for count in (0, None):
            self.assertIsNone(destination_access(district("empty", count)))
        candidate = district("missing", 20)
        candidate["transit_access"] = None
        self.assertIsNone(nearby_destination([{"district": candidate, "visitor_rank": 16, "spending_rank": 16}]))

    def test_missing_one_mode_is_not_zero_or_full_access(self):
        candidate = district("partial", 20)
        candidate["transit_access"].update(bus_stop_within_500m=None, subway_station_within_1km=5)
        self.assertEqual(destination_access(candidate), .25)
        candidate["transit_access"]["subway_station_within_1km"] = None
        self.assertIsNone(destination_access(candidate))

    def test_more_resources_break_equal_access_ties(self):
        candidates = [{"district": district(code, count), "visitor_rank": 10, "spending_rank": 10}
                      for code, count in [("few", 2), ("many", 20)]]
        self.assertEqual(nearby_destination(candidates)["district"]["sgg_cd"], "many")

    def test_distant_candidate_is_not_chosen_without_transport(self):
        source = district("source", 2)
        destination = district("rich", 30)
        destination["transit_access"]["bus_stop_within_500m"] = 0
        self.assertEqual(resource_destinations([source, destination], [source], {}), [])


if __name__ == "__main__":
    unittest.main()
