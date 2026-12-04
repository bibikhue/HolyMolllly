import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services.public_holidays import get_holiday_events


class PublicHolidayTests(unittest.TestCase):
    def test_all_is_exact_union_of_four_countries_with_unique_ids(self):
        combined = get_holiday_events("2026-01-01", "2026-12-31", "ALL")
        individual = [event for country in ("US", "CN", "JP", "TW")
                      for event in get_holiday_events("2026-01-01", "2026-12-31", country)]
        self.assertEqual({event["event_id"] for event in combined}, {event["event_id"] for event in individual})
        self.assertEqual(len(combined), len(individual))
        new_year = get_holiday_events("2026-01-01", "2026-01-01", "ALL")
        self.assertEqual({event["holiday_country"] for event in new_year}, {"US", "CN", "JP", "TW"})

    def test_country_filter_and_range_clipping(self):
        events = get_holiday_events("2026-12-01", "2026-12-31", "US")
        christmas = next(event for event in events if event["start_date"] == "2026-12-25")
        self.assertIn("Christmas", christmas["event_nm"])
        self.assertTrue(all(event["holiday_country"] == "US" and event["start_date"] == event["end_date"] for event in events))
        self.assertEqual(get_holiday_events("2026-12-01", "2026-12-31", "JP"), [])

    def test_observed_new_year_can_fall_in_previous_year(self):
        events = get_holiday_events("2021-12-31", "2021-12-31", "US")
        self.assertEqual(len(events), 1)
        self.assertIn("observed", events[0]["event_nm"].lower())

    def test_leap_day_and_year_boundary_ranges(self):
        self.assertEqual(get_holiday_events("2024-02-29", "2024-02-29", "US"), [])
        events = get_holiday_events("2025-12-25", "2026-01-01", "US")
        self.assertEqual({event["start_date"] for event in events}, {"2025-12-25", "2026-01-01"})

    def test_invalid_country_is_rejected_and_legacy_none_is_empty(self):
        self.assertEqual(get_holiday_events("2026-01-01", "2026-12-31", None), [])
        with self.assertRaises(ValueError):
            get_holiday_events("2026-01-01", "2026-12-31", "KR")

    def test_returned_events_do_not_mutate_cached_holidays(self):
        first = get_holiday_events("2026-01-01", "2026-01-01", "US")
        first[0]["event_nm"] = "changed"
        self.assertNotEqual(get_holiday_events("2026-01-01", "2026-01-01", "US")[0]["event_nm"], "changed")


if __name__ == "__main__":
    unittest.main()
