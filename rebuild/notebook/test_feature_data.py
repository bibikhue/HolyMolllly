import unittest
import numpy as np
import pandas as pd
from feature_data import add_features, make_venue_mapper, provider_location, EVENTS


class FeatureChecks(unittest.TestCase):
    def test_room_mapping_requires_event_provider_and_rejects_conflicts(self):
        self.assertEqual(provider_location("회의실 10", ["evntInfoBpex"])[0], "26170")
        self.assertEqual(provider_location("제1회의실 213호", ["evntInfoBexco"])[0], "26350")
        self.assertIsNone(provider_location("회의실 10", [])[0])
        self.assertIsNone(provider_location("회의실 10", ["evntInfoBpex", "evntInfoBexco"])[0])
        self.assertIsNone(provider_location("회의실 10", ["evntInfoBpex"], "26350")[0])

    def test_event_mapping_does_not_guess_generic_room_or_ambiguous_venue(self):
        places = pd.DataFrame({"name": ["공유공연장", "공유공연장", "영화의전당"], "district_code": ["26110", "26140", "26350"]})
        locate = make_venue_mapper(places)
        self.assertEqual(locate("영화의전당")[0], "26350")
        self.assertIsNone(locate("회의실 10")[0])
        self.assertIsNone(locate("공유공연장")[0])

    def fixture(self):
        index = pd.date_range("2022-01-01", "2026-11-01", freq="MS")
        frame = pd.DataFrame({"actual_count": np.arange(len(index)) * 10. + 100}, index=index)
        events = pd.DataFrame({column: np.arange(len(index), dtype=float) for column in EVENTS}, index=index)
        events["district_code"] = "26110"
        events = events.set_index("district_code", append=True).reorder_levels([1, 0])
        return frame, events

    def test_event_features_use_origin_month_for_each_horizon(self):
        frame, events = self.fixture()
        target = pd.Timestamp("2026-07-01")
        for horizon in (1, 2, 3):
            data = add_features(frame, "26110", horizon, events)
            origin = target - pd.DateOffset(months=horizon)
            for feature in EVENTS:
                self.assertEqual(data.loc[target, feature], events.loc[("26110", origin), feature])

    def test_future_realizations_cannot_change_target_features(self):
        frame, events = self.fixture()
        first = add_features(frame, "26110", 3, events)
        frame.loc[frame.index >= "2026-05-01", "actual_count"] *= 100
        mask = events.index.get_level_values(1) >= pd.Timestamp("2026-05-01")
        events.loc[mask] *= 100
        changed = add_features(frame, "26110", 3, events)
        pd.testing.assert_series_equal(first.loc["2026-07-01", EVENTS], changed.loc["2026-07-01", EVENTS])


if __name__ == "__main__":
    unittest.main()
