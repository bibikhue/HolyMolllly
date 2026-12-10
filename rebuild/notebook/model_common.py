"""Independent district × country models, evaluated at the same forecast origins.

The model_core module supplies the unchanged feature construction and metric
definitions. No city-level prediction is allocated to districts: each district is
fit separately, then reconstructed counts can be summed for a fair city comparison.
"""
import argparse
from concurrent.futures import ProcessPoolExecutor, as_completed
import hashlib
import json
import multiprocessing
import os
from pathlib import Path
import time

HERE = Path(__file__).resolve().parent
RESULTS = HERE / "results"
DATA_DIR = RESULTS / "data"
COMPARISON_DIR = RESULTS / "comparison"
MODEL_DIR = HERE / "models"
os.environ.setdefault("MPLCONFIGDIR", str(HERE / ".matplotlib"))

import joblib
import numpy as np
import pandas as pd

from model_core import (
    ROOT, SOURCES, COUNTRIES, BASE_FEATURES, EXTRA_FEATURES,
    TRAIN_START, TRAIN_END, TEST_START, TEST_END,
    features_for, calculate_metrics, new_model, fixed_training_split, validation_dates,
)

DISTRICTS = {
    "26110": "중구", "26140": "서구", "26170": "동구", "26200": "영도구",
    "26230": "부산진구", "26260": "동래구", "26290": "남구", "26320": "북구",
    "26350": "해운대구", "26380": "사하구", "26410": "금정구", "26440": "강서구",
    "26470": "연제구", "26500": "수영구", "26530": "사상구", "26710": "기장군",
}


def complete_nationality_rows(raw):
    """Fill absent nationalities only inside observed district-month responses.

    A completely unobserved district-month is never synthesized. Explicit source
    values (including zero) remain unchanged; filled cells retain their provenance.
    """
    keys = ["SGG_CD", "YEAR_MONTH", "REGN_NM"]
    if raw.duplicated(keys).any():
        raise ValueError("Duplicate district-month-nationality source rows")
    if raw.TOU_NUM.isna().any() or raw.TOU_NUM.lt(0).any():
        raise ValueError("Existing source values must be observed and nonnegative")
    groups = raw[["SGG_CD", "YEAR_MONTH"]].drop_duplicates()
    nationalities = pd.DataFrame({"REGN_NM": sorted(raw.REGN_NM.unique())})
    grid = groups.merge(nationalities, how="cross")
    completed = grid.merge(raw, on=keys, how="left", validate="one_to_one", indicator=True)
    completed["zero_filled"] = completed.pop("_merge").eq("left_only")
    completed.loc[completed.zero_filled, "TOU_NUM"] = 0.0
    coverage = completed.groupby(["SGG_CD", "YEAR_MONTH"], as_index=False).agg(
        expected_nationalities=("REGN_NM", "size"), zero_filled_rows=("zero_filled", "sum"),
    )
    coverage["nationality_rows"] = coverage.expected_nationalities - coverage.zero_filled_rows
    return completed, coverage


def load_inputs(*, save_preprocessed=False):
    raw = pd.read_csv(SOURCES / "국가별외국인방문객현황.csv", dtype={"SGG_CD": str})
    assert not raw.duplicated(["YEAR_MONTH", "REGN_NM", "SGG_CD"]).any()
    assert set(raw.SGG_CD) == set(DISTRICTS)
    assert raw.TOU_NUM.notna().all() and raw.TOU_NUM.ge(0).all()
    raw, complete = complete_nationality_rows(raw)
    if save_preprocessed:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        raw.to_csv(DATA_DIR / "nationality_counts_zero_filled.csv", index=False, encoding="utf-8-sig")
    all_counts = raw.groupby(["SGG_CD", "YEAR_MONTH"], as_index=False).TOU_NUM.sum()
    all_counts = all_counts.merge(complete[["SGG_CD", "YEAR_MONTH", "zero_filled_rows"]], on=["SGG_CD", "YEAR_MONTH"], validate="one_to_one")
    all_counts = all_counts.rename(columns={"zero_filled_rows": "zero_filled_cells"})
    all_counts["REGN_NM"] = "외국인 전체"
    selected = raw[raw.REGN_NM.isin(COUNTRIES)].copy()
    selected["zero_filled_cells"] = selected.zero_filled.astype(int)
    counts = pd.concat([selected, all_counts], ignore_index=True)
    counts = counts.rename(columns={"SGG_CD": "district_code", "YEAR_MONTH": "target_date", "REGN_NM": "country", "TOU_NUM": "actual_count"})
    counts = counts[["district_code", "target_date", "country", "actual_count", "zero_filled_cells"]]
    counts["target_date"] = pd.to_datetime(counts.target_date)
    counts["district_name"] = counts.district_code.map(DISTRICTS)
    fx = pd.read_csv(SOURCES / "봉진 데이터/원 데이터/환율_월별.csv")
    fx = fx.pivot(index="month", columns="nationality", values="krw_per_unit")
    fx.index = pd.to_datetime(fx.index)
    fx = fx.reindex(pd.date_range(fx.index.min(), counts.target_date.max(), freq="MS")).pct_change(fill_method=None)
    holidays = pd.read_csv(SOURCES / "봉진 데이터/원 데이터/출발국연휴_월별.csv")
    holidays["month"] = pd.to_datetime(holidays.month)
    events = pd.read_csv(SOURCES / "MICE관련행사정보.csv")
    events = events[~events.evntNm.str.contains("테스트|test", case=False, na=False)].drop_duplicates(["YEAR_MONTH", "idx"])
    events = events.groupby(["YEAR_MONTH", "evntSeTxt"]).size().unstack(fill_value=0)
    events.index = pd.to_datetime(events.index)
    events = events.rename(columns={"회의": "past_event_meetings", "전시회": "past_event_exhibitions", "이벤트·공연": "past_event_performances"})
    return counts, fx, holidays, events, complete


def fit_district(version, district, counts, fx, holidays, events):
    """Worker runs one district; final models are stored in a separate small file."""
    start = time.monotonic()
    if version != "baseline":
        raise ValueError("Use service.py to train the service model")
    features = BASE_FEATURES
    subset = counts[counts.district_code.eq(district)]
    predictions, importance, future, models = [], [], [], {}
    for country in COUNTRIES:
        for horizon in (1, 2, 3):
            frame, series = features_for(subset, fx, holidays, events, country, horizon)
            train, test = fixed_training_split(frame, horizon)
            model = new_model().set_params(randomforestregressor__n_jobs=1)
            model.fit(train[features], train.actual_growth_pct)
            for date, row in test.iterrows():
                growth = float(model.predict(frame.loc[[date], features])[0])
                pred = max(float(row.prev_year_cnt) * (1 + growth / 100), 0)
                predictions.append({
                    "version": version, "district_code": district, "district_name": DISTRICTS[district],
                    "country": country, "horizon": horizon, "origin_date": row.origin_date,
                    "target_date": date, "train_start": train.index.min(), "train_end": train.index.max(), "train_n": len(train),
                    "prev_year_count": row.prev_year_cnt, "actual_growth_pct": row.actual_growth_pct,
                    "predicted_growth_pct": growth, "actual_count": row.actual_count,
                    "predicted_count": pred, "clipped_at_zero": growth < -100,
                })
                for feature, value in zip(features, model.named_steps["randomforestregressor"].feature_importances_):
                    importance.append({"version": version, "district_code": district, "district_name": DISTRICTS[district],
                                       "country": country, "horizon": horizon, "feature": feature, "importance": value})
            last_month = series.last_valid_index()
            models[(country, horizon)] = {"model": model, "features": features, "train_start": train.index.min(), "train_end": train.index.max(), "train_n": len(train),
                                          "district_code": district, "district_name": DISTRICTS[district]}
            target = last_month + pd.DateOffset(months=horizon)
            row = frame.loc[target]
            if not pd.notna(row.prev_year_cnt) or row.prev_year_cnt <= 0:
                raise ValueError(f"Missing future restoration reference: {district}, {country}, {horizon}")
            growth = float(model.predict(frame.loc[[target], features])[0])
            future.append({"version": version, "district_code": district, "district_name": DISTRICTS[district],
                           "country": country, "horizon": horizon, "origin_date": last_month, "target_date": target,
                           "train_start": train.index.min(), "train_end": train.index.max(), "train_n": len(train),
                           "prev_year_count": row.prev_year_cnt, "predicted_growth_pct": growth,
                           "predicted_count": max(float(row.prev_year_cnt) * (1 + growth / 100), 0)})
    model_dir = MODEL_DIR / version
    model_dir.mkdir(parents=True, exist_ok=True)
    joblib.dump(models, model_dir / f"{district}.joblib", compress=3)
    return predictions, importance, future, time.monotonic() - start


def aggregate_district_predictions(predictions):
    """Only sum complete 16-district forecasts; never average growth or MAPE."""
    keys = ["version", "country", "horizon", "target_date"]
    assert not predictions.duplicated(keys + ["district_code"]).any()
    coverage = predictions.groupby(keys).district_code.nunique().rename("district_n").reset_index()
    sums = predictions.groupby(keys, as_index=False).agg(
        actual_count=("actual_count", "sum"), predicted_count=("predicted_count", "sum"),
        prev_year_count=("prev_year_count", "sum"), origin_date=("origin_date", "first"),
        train_end=("train_end", "max"),
    ).merge(coverage, on=keys, validate="one_to_one")
    sums = sums[sums.district_n.eq(len(DISTRICTS))].copy()
    sums["actual_growth_pct"] = (sums.actual_count / sums.prev_year_count - 1) * 100
    sums["predicted_growth_pct"] = (sums.predicted_count / sums.prev_year_count - 1) * 100
    return sums, coverage


def run_experiment(version):
    if version != "baseline":
        raise ValueError("Use service.py to train the service model")
    parser = argparse.ArgumentParser(description=f"District × country {version}")
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()
    if not 1 <= args.workers <= 8:
        parser.error("--workers must be between 1 and 8")
    counts, fx, holidays, events, coverage = load_inputs(save_preprocessed=True)
    output_dir = RESULTS / version
    output_dir.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    counts.to_csv(DATA_DIR / "monthly_counts.csv", index=False, encoding="utf-8-sig")
    coverage.to_csv(DATA_DIR / "source_coverage.csv", index=False, encoding="utf-8-sig")
    predictions, importance, future = [], [], []
    started = time.monotonic()
    with ProcessPoolExecutor(max_workers=args.workers, mp_context=multiprocessing.get_context("spawn")) as pool:
        tasks = {pool.submit(fit_district, version, d, counts, fx, holidays, events): d for d in DISTRICTS}
        for number, task in enumerate(as_completed(tasks), 1):
            district = tasks[task]
            rows, weights, forecasts, seconds = task.result()
            predictions.extend(rows)
            importance.extend(weights)
            future.extend(forecasts)
            print(f"{version}: {number}/16 {DISTRICTS[district]} complete ({seconds:.1f}s)", flush=True)
    predictions = pd.DataFrame(predictions).sort_values(["district_code", "country", "horizon", "target_date"])
    assert (predictions.train_end <= predictions.origin_date).all()
    assert predictions.train_end.le(TRAIN_END).all()
    metrics = []
    for (district, country, horizon), rows in predictions.groupby(["district_code", "country", "horizon"]):
        metrics.append({"version": version, "district_code": district, "district_name": DISTRICTS[district],
                        "country": country, "horizon": horizon, **calculate_metrics(rows)})
    importance = pd.DataFrame(importance).groupby(
        ["version", "district_code", "district_name", "country", "horizon", "feature"], as_index=False,
    ).importance.mean()
    aggregated, agg_coverage = aggregate_district_predictions(predictions)
    tables = {
        "predictions": predictions, "metrics": pd.DataFrame(metrics), "importance": importance,
        "future_predictions": pd.DataFrame(future).sort_values(["district_code", "country", "horizon"]),
        "aggregated_predictions": aggregated, "aggregated_coverage": agg_coverage,
    }
    for name, table in tables.items():
        table.to_csv(output_dir / f"{version}_{name}.csv", index=False, encoding="utf-8-sig")
    metadata = {
        "version": version, "granularity": "16 independent districts × 5 markets × 3 horizons",
        "models": 240, "features": BASE_FEATURES,
        "algorithm": "RandomForest: 200 trees, min_samples_leaf=2, random_state=42",
        "target": "year-over-year growth (%), then reconstructed to nonnegative visitor counts",
        "training_start": str(TRAIN_START.date()), "training_end": str(TRAIN_END.date()),
        "evaluation": "Fixed 2023-2025 training; 2026 sequential validation without refitting. 1m Jan-Aug, 2m Feb-Aug, 3m Mar-Aug.",
        "validation_n_by_horizon": {str(h): len(validation_dates(h)) for h in (1, 2, 3)},
        "source_sha256": hashlib.sha256((SOURCES / "국가별외국인방문객현황.csv").read_bytes()).hexdigest(),
        "missing_policy": "Absent nationality cells within observed district-month groups are zero-completed by user instruction. Entirely unobserved district-months remain missing.",
        "zero_filled_source_cells": int(coverage.zero_filled_rows.sum()),
        "elapsed_seconds": time.monotonic() - started,
        "limitations": [
            "Baseline uses month, previous-year count and visitor/growth lags. RF settings are fixed.",
            "Baseline excludes holidays, FX, spending and events. The service model is trained separately with 26 features.",
            "Do not infer causal effects of events, facilities, or policy changes from these predictions.",
            "Zero-completed cells are an explicit modeling convention, not a claim that physical visitor counts were verified as zero. Source CSV remains unchanged.",
            "City aggregation requires all 16 district forecasts; incomplete months excluded from comparison.",
            "Cor2 = squared Pearson correlation, not R2; metrics use reconstructed visit counts.",
            "Monthly data are assumed available at origin end; publication delays not simulated.",
            "District sums contain repeated visits; they are not unique visitors across Busan.",
        ],
    }
    (output_dir / f"{version}_metadata.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{version}: 240 final models saved; {len(predictions)} holdout rows; {metadata['elapsed_seconds']:.1f}s", flush=True)
