"""Checks that protect metric definitions, restoration and forecast timing."""
import unittest
import numpy as np
import pandas as pd
from model_core import BASE_FEATURES, TRAIN_START, TRAIN_END, calculate_metrics, features_for, fixed_training_split, validation_dates


class ModelChecks(unittest.TestCase):
    def test_fixed_training_cutoff_and_horizon_specific_validation(self):
        calendar = pd.date_range("2022-01-01", "2026-08-01", freq="MS")
        for horizon in (1, 2, 3):
            frame = pd.DataFrame({"actual_growth_pct": np.arange(len(calendar), dtype=float), "prev_year_cnt": 100,
                                  "origin_date": calendar - pd.DateOffset(months=horizon)}, index=calendar)
            train, test = fixed_training_split(frame, horizon)
            self.assertEqual(train.index.min(), TRAIN_START)
            self.assertEqual(train.index.max(), TRAIN_END)
            self.assertEqual(len(train), 36)
            self.assertEqual(len(test), 9 - horizon)
            self.assertTrue(test.origin_date.ge(TRAIN_END).all())
            self.assertTrue(test.index.equals(validation_dates(horizon)))
            frame.loc[frame.index >= "2026-01-01", "actual_growth_pct"] = -999
            changed_train, _ = fixed_training_split(frame, horizon)
            pd.testing.assert_frame_equal(train, changed_train)
            shorter_train, shorter_test = fixed_training_split(frame, horizon, pd.Timestamp('2024-01-01'))
            self.assertEqual(len(shorter_train), 24)
            self.assertEqual(shorter_train.index.min(), pd.Timestamp('2024-01-01'))
            self.assertEqual(shorter_train.index.max(), TRAIN_END)
            pd.testing.assert_frame_equal(shorter_test, frame.loc[test.index])

    def test_metrics_are_count_errors_and_squared_correlation(self):
        rows = pd.DataFrame({"actual_count": [100., 200., 300.], "predicted_count": [110., 180., 330.]})
        result = calculate_metrics(rows)
        self.assertAlmostEqual(result["MSE"], 1400 / 3)
        self.assertAlmostEqual(result["RMSE"], np.sqrt(1400 / 3))
        self.assertAlmostEqual(result["MAE"], 20)
        self.assertAlmostEqual(result["MAPE"], 10)
        self.assertAlmostEqual(result["Cor2"], np.corrcoef(rows["actual_count"], rows["predicted_count"])[0, 1] ** 2)

    def test_zero_actual_does_not_create_infinite_mape(self):
        result = calculate_metrics(pd.DataFrame({"actual_count": [0., 100.], "predicted_count": [5., 110.]}))
        self.assertAlmostEqual(result["MAPE"], 10)
        self.assertEqual(result["mape_excluded_zero_actuals"], 1)

    def test_calendar_lags_and_restoration(self):
        calendar = pd.date_range("2023-01-01", "2026-08-01", freq="MS")
        counts = pd.DataFrame({"country": "대만", "target_date": calendar, "actual_count": np.arange(len(calendar)) * 10. + 100})
        fx = pd.DataFrame({"대만": .01}, index=calendar)
        holiday = pd.DataFrame({"nationality": "대만", "month": calendar, "off_days": 10, "hol_weekday": 2, "longbreak_days": 3})
        events = pd.DataFrame({name: np.arange(len(calendar)) for name in ["past_event_meetings", "past_event_exhibitions", "past_event_performances"]}, index=calendar)
        for horizon in (1, 2, 3):
            frame, series = features_for(counts, fx, holiday, events, "대만", horizon)
            target = pd.Timestamp("2026-07-01")
            origin = target - pd.DateOffset(months=horizon)
            row = frame.loc[target]
            self.assertEqual(row["origin_date"], origin)
            self.assertEqual(row["lag_1"], series.loc[origin])
            self.assertEqual(row["past_event_meetings"], events.loc[origin, "past_event_meetings"])
            self.assertAlmostEqual(row["prev_year_cnt"] * (1 + row["actual_growth_pct"] / 100), row["actual_count"])
            # New baseline lags may use only information observed at the origin.
            changed = counts.copy()
            changed.loc[changed.target_date > origin, "actual_count"] *= 100
            changed_frame, _ = features_for(changed, fx, holiday, events, "대만", horizon)
            pd.testing.assert_series_equal(frame.loc[target, BASE_FEATURES], changed_frame.loc[target, BASE_FEATURES])
            self.assertNotEqual(frame.loc[target, "actual_growth_pct"], changed_frame.loc[target, "actual_growth_pct"])


if __name__ == "__main__":
    unittest.main()
