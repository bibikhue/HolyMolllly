"""Shared feature construction, count-based metrics and RF configuration."""
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
os.environ.setdefault("MPLCONFIGDIR", str(HERE / ".matplotlib"))

import numpy as np
import pandas as pd
import matplotlib
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline

matplotlib.use("Agg")

ROOT = next(parent for parent in HERE.parents if (parent / "sources" / "results").is_dir())

SOURCES = ROOT / "sources" / "results"

COUNTRIES = ["대만", "미국", "일본", "중국", "외국인 전체"]

TRAIN_START = pd.Timestamp("2023-01-01")
TRAIN_END = pd.Timestamp("2025-12-01")

TEST_START = pd.Timestamp("2026-01-01")

TEST_END = pd.Timestamp("2026-08-01")

LAG_FEATURES = [
    "lag_1", "lag_2", "lag_3", "lag_6",
    "growth_lag_1", "growth_lag_2", "growth_lag_3",
]

BASE_FEATURES = ["month", "prev_year_cnt"] + LAG_FEATURES

EXTRA_FEATURES = [
    "off_days", "holiday_weekdays", "longbreak_days",
    "exchange_lag_1", "exchange_lag_2", "exchange_lag_3", "exchange_rolling_3",
    "past_event_meetings", "past_event_exhibitions", "past_event_performances",
]


def validation_dates(horizon):
    """Evaluate only forecasts made at/after the fixed training cutoff."""
    first_target = max(TEST_START, TRAIN_END + pd.DateOffset(months=horizon))
    return pd.date_range(first_target, TEST_END, freq="MS")


def fixed_training_split(frame, horizon, training_start=TRAIN_START):
    eligible = frame.actual_growth_pct.notna() & frame.prev_year_cnt.gt(0)
    train = frame.loc[eligible & (frame.index >= training_start) & (frame.index <= TRAIN_END)]
    test = frame.loc[eligible & frame.index.isin(validation_dates(horizon))]
    if len(train) < 12 or not test.index.equals(validation_dates(horizon)):
        raise ValueError("Incomplete fixed training/validation coverage")
    assert train.index.max() <= TRAIN_END
    assert test.origin_date.ge(TRAIN_END).all()
    return train, test

def features_for(counts, fx, holidays, events, country, horizon):
    series = counts[counts["country"].eq(country)].set_index("target_date")["actual_count"].sort_index()
    # Continuous calendar prevents a missing month from changing lag semantics.
    calendar = pd.date_range(series.index.min(), series.index.max() + pd.DateOffset(months=3), freq="MS")
    series = series.reindex(calendar)
    frame = pd.DataFrame({"actual_count": series})
    frame.index.name = "target_date"
    frame["month"] = frame.index.month
    frame["prev_year_cnt"] = series.shift(12)
    frame["actual_growth_pct"] = (series / frame["prev_year_cnt"] - 1) * 100
    frame["origin_date"] = frame.index - pd.DateOffset(months=horizon)
    for lag in [1, 2, 3, 6]:
        frame[f"lag_{lag}"] = series.shift(horizon + lag - 1)
    for lag in [1, 2, 3]:
        frame[f"growth_lag_{lag}"] = frame["actual_growth_pct"].shift(horizon + lag - 1)

    holiday_columns = {"off_days": "off_days", "hol_weekday": "holiday_weekdays", "longbreak_days": "longbreak_days"}
    hol = holidays[holidays["nationality"].eq(country)].set_index("month")
    if country == "외국인 전체":
        # Unweighted calendar averages; not an invented holiday calendar or FX.
        hol = holidays.groupby("month")[list(holiday_columns)].mean()
        rates = fx.mean(axis=1)
    else:
        rates = fx[country]
    for source, name in holiday_columns.items():
        frame[name] = hol[source].reindex(calendar)
    rates = rates.reindex(calendar)
    for lag in [1, 2, 3]:
        frame[f"exchange_lag_{lag}"] = rates.shift(horizon + lag - 1)
    frame["exchange_rolling_3"] = rates.shift(horizon).rolling(3).mean()
    # Use origin-month history, not realized target-month event counts.
    for name in ["past_event_meetings", "past_event_exhibitions", "past_event_performances"]:
        frame[name] = events[name].reindex(frame["origin_date"]).to_numpy()
    frame = frame.replace([np.inf, -np.inf], np.nan)
    return frame, series

def calculate_metrics(rows):
    actual = rows["actual_count"].to_numpy(dtype=float)
    predicted = rows["predicted_count"].to_numpy(dtype=float)
    error = actual - predicted
    nonzero = actual != 0
    cor = np.corrcoef(actual, predicted)[0, 1] if len(actual) > 1 and np.std(actual) > 0 and np.std(predicted) > 0 else np.nan
    return {
        "n": len(actual), "RMSE": float(np.sqrt(np.mean(error**2))),
        "MAE": float(np.mean(np.abs(error))), "MSE": float(np.mean(error**2)),
        "Cor2": float(cor**2),
        "MAPE": float(np.mean(np.abs(error[nonzero] / actual[nonzero])) * 100) if nonzero.any() else np.nan,
        "mape_excluded_zero_actuals": int((~nonzero).sum()),
    }

def new_model():
    return make_pipeline(
        SimpleImputer(strategy="median", keep_empty_features=True),
        RandomForestRegressor(n_estimators=200, min_samples_leaf=2, random_state=42, n_jobs=2),
    )
