import sys
import unittest
from datetime import date, datetime, timezone
from pathlib import Path
from unittest.mock import Mock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services import weekly_events as service


class WeeklyEventsTests(unittest.TestCase):
    def settings(self, **overrides):
        return {"email": " Reader@Example.com ", "start_date": "2090-12-01",
                "end_date": None, "categories": ["mice", "festival"],
                "weekdays": [0, 4], "send_time": "09:00", **overrides}

    def subscription(self, **overrides):
        return {"id": 7, "email": "reader@example.com", "start_date": date(2026, 12, 1),
                "end_date": None, "categories": ["festival"], "weekdays": [3],
                "send_time": "09:00", "registered_at": datetime(2026, 12, 2), **overrides}

    def test_settings_normalize_email_dates_and_selections(self):
        actual = service.validate_settings(self.settings(weekdays=[4, 0, 4]))
        self.assertEqual(actual["email"], "reader@example.com")
        self.assertEqual(actual["start_date"], date(2090, 12, 1))
        self.assertIsNone(actual["end_date"])
        self.assertEqual(actual["weekdays"], [0, 4])

    def test_reject_invalid_settings(self):
        cases = [{"email": "bad"}, {"start_date": "2090-02-30"},
                 {"end_date": "2090-11-30"}, {"end_date": "2020-01-01", "start_date": "2019-01-01"},
                 {"categories": []}, {"categories": ["unknown"]},
                 {"weekdays": []}, {"weekdays": [7]}, {"weekdays": [True]},
                 {"send_time": "24:00"}, {"send_time": "9:00"}]
        for case in cases:
            with self.subTest(case=case), self.assertRaises(ValueError):
                service.validate_settings(self.settings(**case))

    def test_holiday_only_subscription_and_country_validation(self):
        actual = service.validate_settings(self.settings(categories=[], holiday_country="US"))
        self.assertEqual(actual["categories"], [])
        self.assertEqual(actual["holiday_country"], "US")
        self.assertIsNone(service.validate_settings(self.settings())["holiday_country"])
        with self.assertRaises(ValueError):
            service.validate_settings(self.settings(holiday_country="KR"))

    def test_digest_includes_only_selected_country_holidays(self):
        from services.public_holidays import get_holiday_events
        events = get_holiday_events("2026-01-01", "2026-01-01", "ALL")
        subscription = self.subscription(categories=[], holiday_country="US")
        body = service.compose_digest(subscription, date(2026, 1, 1), events)
        self.assertIn("공휴일 국가: 미국", body)
        self.assertIn("미국 ·", body)
        for country in ("중국", "일본", "대만"):
            self.assertNotIn(f"{country} ·", body)
        legacy_body = service.compose_digest(self.subscription(), date(2026, 1, 1), events)
        self.assertNotIn("[공휴일]", legacy_body)

    def test_scheduled_delivery_generates_selected_holidays_without_sending_mail(self):
        repository = Mock()
        repository.get_active.return_value = [self.subscription(categories=[], holiday_country="US",
            start_date=date(2026, 12, 1), weekdays=[4])]
        repository.claim.return_value = "token"
        with patch.object(service, "_repository", return_value=repository), \
             patch.object(service, "_get_events", return_value=[]), \
             patch.object(service, "send_email") as send:
            service.deliver_due(datetime(2026, 12, 25, tzinfo=timezone.utc))
        self.assertIn("Christmas", send.call_args.args[2])
        self.assertIn("공휴일 국가: 미국", send.call_args.args[2])

    def test_register_and_unsubscribe_use_same_normalized_email(self):
        repository = Mock()
        with patch.object(service, "_repository", return_value=repository), patch.object(service, "_save") as save:
            service.subscribe(self.settings())
            self.assertEqual(save.call_args.args[1]["email"], "reader@example.com")
            service.unsubscribe(" Reader@Example.com ")
            save.assert_called_with(repository.unsubscribe, "reader@example.com")

    def test_due_uses_korean_weekday_and_time(self):
        # UTC Thursday 00:00 is Korean Thursday 09:00.
        self.assertTrue(service.is_due(self.subscription(), datetime(2026, 12, 3, tzinfo=timezone.utc)))
        self.assertFalse(service.is_due(self.subscription(), datetime(2026, 12, 2, 23, 59, tzinfo=timezone.utc)))
        self.assertFalse(service.is_due(self.subscription(), datetime(2026, 12, 4, tzinfo=timezone.utc)))

    def test_no_retrospective_delivery_for_late_registration(self):
        late = self.subscription(registered_at=datetime(2026, 12, 3, 0, 1))
        self.assertFalse(service.is_due(late, datetime(2026, 12, 3, 12, tzinfo=timezone.utc)))

    def test_due_respects_start_end_and_includes_final_day(self):
        now = datetime(2026, 12, 3, tzinfo=timezone.utc)
        self.assertFalse(service.is_due(self.subscription(start_date=date(2026, 12, 4)), now))
        self.assertFalse(service.is_due(self.subscription(end_date=date(2026, 12, 2)), now))
        self.assertTrue(service.is_due(self.subscription(end_date=date(2026, 12, 3)), now))

    def test_digest_filters_categories_and_contains_event_details(self):
        events = [{"category": "festival", "event_nm": "부산 축제", "start_date": "2026-12-03",
                   "end_date": "2026-12-04", "event_time": "10:00", "place_nm": "광장"},
                  {"category": "concert", "event_nm": "제외 공연"}]
        body = service.compose_digest(self.subscription(end_date=date(2026, 12, 5)), date(2026, 12, 3), events)
        for value in ["2026-12-03 ~ 2026-12-05", "부산 축제", "10:00", "광장", "해지"]:
            self.assertIn(value, body)
        self.assertNotIn("제외 공연", body)
        self.assertIn("일정이 없습니다", service.compose_digest(self.subscription(), date(2026, 12, 3), []))

    def test_delivery_claims_before_sending_and_records_success(self):
        repository = Mock()
        repository.get_active.return_value = [self.subscription(end_date=date(2026, 12, 5))]
        repository.claim.return_value = "claim-token"
        with patch.object(service, "_repository", return_value=repository), \
             patch.object(service, "_get_events", return_value=[]) as events, \
             patch.object(service, "send_email") as send:
            service.deliver_due(datetime(2026, 12, 3, tzinfo=timezone.utc))
        events.assert_called_once_with("2026-12-03", "2026-12-05")
        self.assertEqual(send.call_args.args[0], "reader@example.com")
        repository.finish.assert_called_once_with(7, date(2026, 12, 3), "claim-token", True)

    def test_delivery_skips_already_claimed_or_cancelled_subscription(self):
        repository = Mock()
        repository.get_active.return_value = [self.subscription()]
        repository.claim.return_value = None
        with patch.object(service, "_repository", return_value=repository), patch.object(service, "send_email") as send:
            service.deliver_due(datetime(2026, 12, 3, tzinfo=timezone.utc))
        send.assert_not_called()
        repository.finish.assert_not_called()

    def test_failed_delivery_is_recorded_and_other_subscriptions_continue(self):
        repository = Mock()
        repository.get_active.return_value = [self.subscription(), self.subscription(id=8)]
        repository.claim.return_value = "token"
        with patch.object(service, "_repository", return_value=repository), \
             patch.object(service, "_get_events", return_value=[]), \
             patch.object(service, "send_email", side_effect=[ValueError(502, "secret SMTP response"), None]), \
             self.assertLogs(service.logger, level="ERROR") as logs:
            service.deliver_due(datetime(2026, 12, 3, tzinfo=timezone.utc))
        self.assertNotIn("secret", "".join(logs.output))
        self.assertNotIn("reader@", "".join(logs.output))
        repository.finish.assert_any_call(7, date(2026, 12, 3), "token", False)
        repository.finish.assert_any_call(8, date(2026, 12, 3), "token", True)


if __name__ == "__main__":
    unittest.main()
