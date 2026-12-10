"""Freeze non-control inputs at the current origin and export exact RF inference.

Only fixed-feature branches are pruned. Every possible split on the seven event
controls is retained, so this is the saved service model, not a surrogate.
Neither model weights nor source/training data are modified.
"""
import argparse
import hashlib
import json
from pathlib import Path
import joblib
import numpy as np
import pandas as pd
from model_common import ROOT, RESULTS, MODEL_DIR, DISTRICTS, COUNTRIES, TRAIN_START, TRAIN_END, load_inputs, features_for
from feature_data import EVENTS, CONTROLS
from export_home_forecast import export_home_forecast

DEST = ROOT / "rebuild/frontend/public/data/forecast"
CODES = dict(zip(COUNTRIES, ["158", "840", "392", "156", "all"]))
FEATURE_LABELS = {
    "month": "예측월",
    "prev_year_cnt": "전년 같은 달 방문객 수",
    "lag_1": "최근 방문객 수",
    "lag_2": "기준월 1개월 전 방문객 수",
    "lag_3": "기준월 2개월 전 방문객 수",
    "lag_6": "기준월 5개월 전 방문객 수",
    "growth_lag_1": "최근 방문객 전년 대비 증감률",
    "growth_lag_2": "1개월 전 방문객 전년 대비 증감률",
    "growth_lag_3": "2개월 전 방문객 전년 대비 증감률",
    "off_days": "출발국 휴일 수",
    "holiday_weekdays": "출발국 평일 공휴일 수",
    "longbreak_days": "출발국 연휴 일수",
    "exchange_lag_1": "최근 환율 변동률",
    "exchange_lag_2": "1개월 전 환율 변동률",
    "exchange_lag_3": "2개월 전 환율 변동률",
    "exchange_rolling_3": "최근 3개월 평균 환율 변동률",
    "past_event_meetings": "부산 전체 회의 건수",
    "past_event_exhibitions": "부산 전체 전시회 건수",
    "past_event_performances": "부산 전체 이벤트·공연 건수",
    **{control["key"]: control["label"] for control in CONTROLS},
}


def model_importance(stored):
    """Global RF impurity importance, normalized over all original features."""
    weights = stored["model"].named_steps["randomforestregressor"].feature_importances_
    rows = [{"feature": feature, "label": FEATURE_LABELS[feature], "importance": float(weight),
             "controllable": feature in EVENTS} for feature, weight in zip(stored["features"], weights)]
    return sorted(rows, key=lambda row: -row["importance"])


def refresh_importance():
    """Add importance without re-exporting or changing frozen predictions."""
    for district in DISTRICTS:
        asset = DEST / f"{district}.json"
        payload = json.loads(asset.read_text(encoding="utf-8"))
        path = MODEL_DIR / f"service/{district}.joblib"
        assert payload["model_sha256"] == hashlib.sha256(path.read_bytes()).hexdigest(), "Saved prediction/model mismatch"
        bundle = joblib.load(path)
        for country, code in CODES.items():
            for forecast in payload["countries"][code]["forecasts"]:
                forecast["importance"] = model_importance(bundle[(country, forecast["horizon"])])
        dump(asset, payload)
    print("Exported original RF importances for all 240 models; predictions unchanged")


def dump(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False), encoding="utf-8")


def reduce_tree(tree, fixed, variable_indices, node=0):
    feature = int(tree.feature[node])
    if feature < 0:
        return float(tree.value[node, 0, 0])
    left, right = int(tree.children_left[node]), int(tree.children_right[node])
    threshold = float(tree.threshold[node])
    if feature not in variable_indices:
        # Convert the float32 value back to a Python float for a float64
        # comparison. NumPy scalar promotion would round the threshold down.
        return reduce_tree(tree, fixed, variable_indices, left if float(fixed[feature]) <= threshold else right)
    a = reduce_tree(tree, fixed, variable_indices, left)
    b = reduce_tree(tree, fixed, variable_indices, right)
    return a if a == b else [variable_indices[feature], threshold, a, b]


def main(destination=DEST):
    destination = Path(destination)
    counts, fx, holidays, old_events, _ = load_inputs()
    local = pd.read_csv(RESULTS / "service_inputs/local_event_months.csv", dtype={"district_code": str}, parse_dates=["month"])
    future = pd.read_csv(RESULTS / "service/service_future_predictions.csv", dtype={"district_code": str}, parse_dates=["origin_date", "target_date"])
    origins = counts.groupby(["district_code", "country"]).target_date.max()
    assert origins.nunique() == 1, "A common observed origin is required"
    origin = origins.iloc[0]
    assert future.origin_date.eq(origin).all() and len(future) == 240
    months = [(origin + pd.DateOffset(months=h)).strftime("%Y-%m") for h in (1, 2, 3)]
    metadata = json.loads((RESULTS / "service/service_metadata.json").read_text())
    training_starts = metadata["training_start_by_country"]
    config = {"origin_month": origin.strftime("%Y-%m"), "months": months, "controls": CONTROLS,
              "model": "service", "training_start": TRAIN_START.strftime("%Y-%m"), "training_end": TRAIN_END.strftime("%Y-%m"),
              "training_start_by_country": {CODES[country]: pd.Timestamp(start).strftime("%Y-%m") for country, start in training_starts.items()},
              "model_event_timing": "origin_month", "districts": {},
              "note": "Historical model sensitivity, not a causal policy effect."}
    verification = []
    for district, name in DISTRICTS.items():
        path = MODEL_DIR / f"service/{district}.joblib"
        bundle = joblib.load(path)
        activity = local[local.district_code.eq(district)].set_index("month")
        base = activity.loc[origin, EVENTS].to_dict()
        raw = {key: int(round(np.expm1(value) if key.endswith("_log") else value)) for key, value in base.items()}
        maxima = activity[EVENTS].max().to_dict()
        maxima = {key: int(round(np.expm1(value) if key.endswith("_log") else value)) for key, value in maxima.items()}
        payload = {"origin_month": config["origin_month"], "model": "service", "district_code": district,
                   "model_sha256": hashlib.sha256(path.read_bytes()).hexdigest(), "training_end": config["training_end"], "countries": {}}
        for country in COUNTRIES:
            frame, series = features_for(counts[counts.district_code.eq(district)], fx, holidays, old_events, country, 1)
            history = series.reindex(pd.date_range(origin - pd.DateOffset(months=6), origin, freq="MS"))
            assert history.notna().all(), (district, country, "incomplete history")
            market = {"history": [{"month": date.strftime("%Y-%m"), "count": float(value)} for date, value in history.items()], "forecasts": []}
            for horizon in (1, 2, 3):
                stored = bundle[(country, horizon)]
                assert pd.Timestamp(stored["train_start"]) == pd.Timestamp(training_starts[country])
                assert TRAIN_START <= pd.Timestamp(stored["train_end"]) <= TRAIN_END <= origin
                frame, _ = features_for(counts[counts.district_code.eq(district)], fx, holidays, old_events, country, horizon)
                target = origin + pd.DateOffset(months=horizon)
                row = frame.loc[[target]].copy()
                for key in EVENTS:
                    row[key] = base[key]
                row = row[stored["features"]]
                model = stored["model"]
                fixed = model.named_steps["simpleimputer"].transform(row)[0].astype(np.float32)
                forest = model.named_steps["randomforestregressor"]
                variable_indices = {stored["features"].index(key): i for i, key in enumerate(EVENTS)}
                trees = [reduce_tree(tree.tree_, fixed, variable_indices) for tree in forest.estimators_]
                growth = float(model.predict(row)[0])
                reference = float(frame.loc[target, "prev_year_cnt"])
                restored = max(reference * (1 + growth / 100), 0)
                expected = future[future.district_code.eq(district) & future.country.eq(country) & future.horizon.eq(horizon)].iloc[0]
                assert np.isclose(restored, expected.predicted_count, atol=1e-6)
                market["forecasts"].append({"horizon": horizon, "month": target.strftime("%Y-%m"), "prev_year_count": reference,
                                            "training_start": pd.Timestamp(stored["train_start"]).strftime("%Y-%m"),
                                            "baseline": restored, "trees": trees, "importance": model_importance(stored)})
                for factor in (0, 1, 2, 5):
                    controls = {key: value * factor for key, value in raw.items()}
                    scenario = row.copy()
                    for key, value in controls.items():
                        scenario[key] = np.log1p(value) if key.endswith("_log") else value
                    expected_count = max(reference * (1 + float(model.predict(scenario)[0]) / 100), 0)
                    verification.append({"district": district, "country": CODES[country], "horizon": horizon, "controls": controls, "expected": expected_count})
            payload["countries"][CODES[country]] = market
        dump(destination / f"{district}.json", payload)
        config["districts"][district] = {"name": name, "observed_maxima": maxima, "months": {config["origin_month"]: raw},
                                        "asset": f"/data/forecast/{district}.json"}
    dump(destination / "config.json", config)
    export_home_forecast(folder=destination, output=destination.parent / "home-forecast.json")
    dump(RESULTS / "forecast/verification.json", verification)
    print(f"Exported 240 saved models, {len(verification)} parity scenarios, origin {origin:%Y-%m}, history from {history.index.min():%Y-%m}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--importance-only", action="store_true", help="Refresh importances using the same model checksums")
    parser.add_argument("--output-dir", type=Path, default=DEST, help="Generate all prediction assets in a staging directory")
    args = parser.parse_args()
    if args.importance_only:
        refresh_importance()
    else:
        main(args.output_dir)
