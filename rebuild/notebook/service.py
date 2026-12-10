"""Train the 240 service models: visitor lags, holidays, FX and local events."""
import argparse
from concurrent.futures import ProcessPoolExecutor, as_completed
import hashlib
import json
import multiprocessing
import time
import joblib
import pandas as pd
from model_common import (
    HERE, RESULTS, MODEL_DIR, DISTRICTS, COUNTRIES, BASE_FEATURES, EXTRA_FEATURES,
    TRAIN_START, TRAIN_END, TEST_START, TEST_END, load_inputs, features_for, new_model,
    calculate_metrics, aggregate_district_predictions, fixed_training_split, validation_dates,
)
from feature_data import EVENTS, prepare_inputs, add_features

SERVICE_FEATURES = BASE_FEATURES + EXTRA_FEATURES + EVENTS
OUT = RESULTS / 'service'
TRAINING_START_BY_COUNTRY = {country: pd.Timestamp('2024-01-01') if country in {'대만', '미국', '일본'} else TRAIN_START
                             for country in COUNTRIES}


def fit_region(district, inputs, events):
    counts, fx, holidays, old_events, _ = inputs
    counts = counts[counts.district_code.eq(district)]
    rows, weights, availability, future, models = [], [], [], [], {}
    for country in COUNTRIES:
        for horizon in (1, 2, 3):
            original, series = features_for(counts, fx, holidays, old_events, country, horizon)
            frame = add_features(original, district, horizon, events)
            train, test = fixed_training_split(frame, horizon, TRAINING_START_BY_COUNTRY[country])
            model = new_model().set_params(randomforestregressor__n_jobs=1)
            model.fit(train[SERVICE_FEATURES], train.actual_growth_pct)
            for date, row in test.iterrows():
                growth = float(model.predict(frame.loc[[date], SERVICE_FEATURES])[0])
                rows.append({'version': 'service', 'district_code': district, 'district_name': DISTRICTS[district],
                             'country': country, 'horizon': horizon, 'target_date': date, 'origin_date': row.origin_date,
                             'train_start': train.index.min(), 'train_end': train.index.max(), 'train_n': len(train), 'actual_count': row.actual_count,
                             'prev_year_count': row.prev_year_cnt, 'actual_growth_pct': row.actual_growth_pct,
                             'predicted_growth_pct': growth, 'predicted_count': max(row.prev_year_cnt * (1 + growth / 100), 0)})
                for feature, importance in zip(SERVICE_FEATURES, model.named_steps['randomforestregressor'].feature_importances_):
                    key = {'version': 'service', 'district_code': district, 'country': country, 'horizon': horizon, 'feature': feature}
                    weights.append({**key, 'importance': importance})
                    availability.append({**key, 'missing_fraction': train[feature].isna().mean(),
                                         'distinct_training_values': train[feature].nunique()})
            origin = series.last_valid_index()
            models[(country, horizon)] = {'model': model, 'features': SERVICE_FEATURES, 'additional_features': EXTRA_FEATURES + EVENTS,
                                         'train_start': train.index.min(), 'train_end': train.index.max(), 'train_n': len(train),
                                         'district_code': district, 'country': country, 'horizon': horizon}
            target = origin + pd.DateOffset(months=horizon)
            row = frame.loc[target]
            growth = float(model.predict(frame.loc[[target], SERVICE_FEATURES])[0])
            future.append({'version': 'service', 'district_code': district, 'district_name': DISTRICTS[district],
                           'country': country, 'horizon': horizon, 'origin_date': origin, 'target_date': target,
                           'train_start': train.index.min(), 'train_end': train.index.max(), 'train_n': len(train),
                           'prev_year_count': row.prev_year_cnt, 'predicted_growth_pct': growth,
                           'predicted_count': max(row.prev_year_cnt * (1 + growth / 100), 0)})
    destination = MODEL_DIR / 'service'
    destination.mkdir(parents=True, exist_ok=True)
    joblib.dump(models, destination / f'{district}.joblib', compress=3)
    return rows, weights, availability, future


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--workers', type=int, default=4)
    args = parser.parse_args()
    if not 1 <= args.workers <= 8:
        parser.error('workers must be 1..8')
    OUT.mkdir(parents=True, exist_ok=True)
    reference = [*(RESULTS / 'baseline').glob('*'), *(MODEL_DIR / 'baseline').glob('*.joblib')]
    manifest = {str(path.relative_to(HERE)): hashlib.sha256(path.read_bytes()).hexdigest() for path in reference if path.is_file()}
    inputs = load_inputs()
    events, mapping = prepare_inputs()
    started = time.monotonic()
    all_rows, all_weights, all_availability, all_future = [], [], [], []
    with ProcessPoolExecutor(max_workers=args.workers, mp_context=multiprocessing.get_context('spawn')) as executor:
        jobs = {executor.submit(fit_region, district, inputs, events): district for district in DISTRICTS}
        for number, job in enumerate(as_completed(jobs), 1):
            rows, weights, availability, future = job.result()
            all_rows.extend(rows); all_weights.extend(weights); all_availability.extend(availability); all_future.extend(future)
            print(f'{number}/16 {DISTRICTS[jobs[job]]}: service complete ({time.monotonic()-started:.1f}s)', flush=True)
    predictions = pd.DataFrame(all_rows).sort_values(['district_code', 'country', 'horizon', 'target_date'])
    assert len(predictions) == len(DISTRICTS) * len(COUNTRIES) * sum(len(validation_dates(h)) for h in (1, 2, 3))
    assert (predictions.train_end <= predictions.origin_date).all() and predictions.train_end.le(TRAIN_END).all()
    aggregated, coverage = aggregate_district_predictions(predictions)
    local_metrics = [{'version': 'service', 'district_code': district, 'district_name': DISTRICTS[district],
                      'country': country, 'horizon': horizon, **calculate_metrics(frame)}
                     for (district, country, horizon), frame in predictions.groupby(['district_code', 'country', 'horizon'])]
    city_metrics = [{'version': 'service', 'country': country, 'horizon': horizon, **calculate_metrics(frame)}
                    for (country, horizon), frame in aggregated.groupby(['country', 'horizon'])]
    keys = ['version', 'district_code', 'country', 'horizon', 'feature']
    importance = pd.DataFrame(all_weights).groupby(keys, as_index=False).importance.mean()
    missing = pd.DataFrame(all_availability).groupby(keys, as_index=False)[['missing_fraction', 'distinct_training_values']].mean()
    tables = {'predictions': predictions, 'metrics': pd.DataFrame(local_metrics), 'city_metrics': pd.DataFrame(city_metrics),
              'aggregated_predictions': aggregated, 'aggregated_coverage': coverage, 'importance': importance,
              'feature_availability': missing, 'future_predictions': pd.DataFrame(all_future)}
    for name, frame in tables.items():
        frame.to_csv(OUT / f'service_{name}.csv', index=False, encoding='utf-8-sig')
    metadata = {'version': 'service', 'models': 240, 'features': SERVICE_FEATURES, 'additional_features': EXTRA_FEATURES + EVENTS,
                'algorithm': 'RF 200 trees; min_samples_leaf=2; random_state=42',
                'training_start': str(TRAIN_START.date()), 'training_end': str(TRAIN_END.date()),
                'training_start_by_country': {country: str(start.date()) for country, start in TRAINING_START_BY_COUNTRY.items()},
                'evaluation': 'Fixed 2023-2025 training (Taiwan/US/Japan: 2024-2025); 2026 validation without refitting. 1m Jan-Aug, 2m Feb-Aug, 3m Mar-Aug.',
                'validation_n_by_horizon': {str(h): len(validation_dates(h)) for h in (1, 2, 3)},
                'timing': 'Visitor lags use origin and earlier; local events use origin-month activity',
                'events': mapping,
                'limitations': ['Event venue mapping is partial and audited.',
                                'Predictive sensitivity does not establish causal policy effects.',
                                'Evaluation has 8/7/6 months for horizons 1/2/3; publication timing assumptions remain.']}
    (OUT / 'service_metadata.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding='utf-8')
    for name, digest in manifest.items():
        assert hashlib.sha256((HERE / name).read_bytes()).hexdigest() == digest, name
    print(f'Saved 240 service models. Baseline unchanged. Elapsed {time.monotonic()-started:.1f}s', flush=True)


if __name__ == '__main__':
    main()
