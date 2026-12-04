import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services import calendar
from repositories import weekly_events as repository
from services import weekly_events


class CalendarHolidayIntegrationTests(unittest.TestCase):
    def test_existing_calendar_calls_keep_original_events(self):
        original = [{"event_id": 1, "category": "mice", "start_date": "2026-12-01", "event_nm": "행사"}]
        with patch.object(calendar.calendar_repository, "get_events", return_value=original) as fetch:
            result = calendar.get_month_events(2026, 12)
        self.assertEqual(result["events"], original)
        fetch.assert_called_once_with("2026-12-01", "2026-12-31")

    def test_selected_country_holidays_are_generated_alongside_events(self):
        with patch.object(calendar.calendar_repository, "get_events", return_value=[]):
            result = calendar.get_month_events(2026, 12, "US")
        self.assertEqual(len(result["events"]), 1)
        self.assertEqual(result["events"][0]["start_date"], "2026-12-25")
        self.assertEqual(result["events"][0]["holiday_country"], "US")

    def test_invalid_country_does_not_query_event_database(self):
        with patch.object(calendar.calendar_repository, "get_events") as fetch:
            with self.assertRaises(ValueError):
                calendar.get_month_events(2026, 12, "KR")
        fetch.assert_not_called()

    def test_subscription_persists_country_separately_from_event_types(self):
        settings = weekly_events.validate_settings({"email": "reader@example.com", "start_date": "2090-01-01",
            "end_date": None, "categories": ["mice"], "holiday_country": "TW", "weekdays": [0], "send_time": "09:00"})
        with patch.object(repository, "ensure_tables"), patch.object(repository, "get_connection") as connection:
            repository.subscribe(settings)
            args = connection.return_value.__enter__.return_value.execute.call_args.args
        self.assertIn(":holiday_country", str(args[0]))
        self.assertEqual(args[1]["holiday_country"], "TW")
        self.assertEqual(args[1]["categories"], '["mice"]')


if __name__ == "__main__":
    unittest.main()
