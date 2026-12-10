"""Protect fair aggregation and actual/forecast timing."""
import unittest
import numpy as np
import pandas as pd
from model_common import DISTRICTS, aggregate_district_predictions, complete_nationality_rows


class DistrictChecks(unittest.TestCase):
    def test_zero_completion_preserves_values_and_does_not_invent_missing_months(self):
        raw = pd.DataFrame({
            "SGG_CD": ["26110", "26110", "26110", "26140"],
            "YEAR_MONTH": ["2026-01", "2026-01", "2026-03", "2026-01"],
            "REGN_NM": ["대만", "미국", "대만", "미국"],
            "TOU_NUM": [100., 0., 150., 20.],
        })
        completed, coverage = complete_nationality_rows(raw)
        self.assertEqual(len(completed), 6)
        filled = completed[completed.zero_filled]
        self.assertEqual(len(filled), 2)
        self.assertTrue(filled.TOU_NUM.eq(0).all())
        self.assertFalse(completed.YEAR_MONTH.eq("2026-02").any())
        self.assertFalse(((completed.SGG_CD == "26140") & (completed.YEAR_MONTH == "2026-03")).any())
        preserved = completed[~completed.zero_filled].merge(raw, on=["SGG_CD", "YEAR_MONTH", "REGN_NM"], suffixes=("", "_raw"))
        self.assertTrue(preserved.TOU_NUM.eq(preserved.TOU_NUM_raw).all())
        self.assertEqual(coverage.zero_filled_rows.sum(), 2)

    def test_explicit_source_missing_value_is_not_relabelled_as_zero(self):
        raw = pd.DataFrame({"SGG_CD": ["26110"], "YEAR_MONTH": ["2026-01"], "REGN_NM": ["대만"], "TOU_NUM": [np.nan]})
        with self.assertRaises(ValueError):
            complete_nationality_rows(raw)

    def rows(self):
        return pd.DataFrame({
            "version": "service", "country": "대만", "horizon": 1,
            "target_date": pd.Timestamp("2026-01-01"), "origin_date": pd.Timestamp("2025-12-01"),
            "train_end": pd.Timestamp("2025-12-01"), "district_code": list(DISTRICTS),
            "actual_count": np.arange(16) + 100., "predicted_count": np.arange(16) * 2. + 100.,
            "prev_year_count": np.arange(16) * 3. + 100.,
        })

    def test_sum_counts_and_restore_weighted_growth(self):
        rows = self.rows()
        total, coverage = aggregate_district_predictions(rows)
        self.assertEqual(len(total), 1)
        self.assertEqual(total.iloc[0].actual_count, rows.actual_count.sum())
        self.assertEqual(total.iloc[0].predicted_count, rows.predicted_count.sum())
        row = total.iloc[0]
        self.assertAlmostEqual(row.prev_year_count * (1 + row.predicted_growth_pct / 100), row.predicted_count)
        self.assertEqual(coverage.iloc[0].district_n, 16)

    def test_incomplete_districts_are_not_accepted_as_city_total(self):
        total, coverage = aggregate_district_predictions(self.rows().iloc[:-1])
        self.assertTrue(total.empty)
        self.assertEqual(coverage.iloc[0].district_n, 15)

    def test_duplicate_district_forecasts_raise(self):
        rows = self.rows()
        with self.assertRaises(AssertionError):
            aggregate_district_predictions(pd.concat([rows, rows.iloc[[0]]]))

if __name__ == "__main__":
    unittest.main()
