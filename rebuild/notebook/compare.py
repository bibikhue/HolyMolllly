"""Compare the retained independent-district baseline and service models only."""
from model_common import RESULTS, COMPARISON_DIR, COUNTRIES, DISTRICTS, calculate_metrics
import matplotlib.pyplot as plt
from matplotlib import font_manager
import pandas as pd
from sklearn.metrics import r2_score


def compare():
    COMPARISON_DIR.mkdir(parents=True, exist_ok=True)
    scores = []
    for version in ('baseline', 'service'):
        frame = pd.read_csv(RESULTS / version / f'{version}_aggregated_predictions.csv')
        for (country, horizon), group in frame.groupby(['country', 'horizon'], sort=False):
            scores.append({'version': version, 'country': country, 'horizon': horizon, **calculate_metrics(group),
                           'R2': r2_score(group.actual_count, group.predicted_count)})
    metrics = pd.DataFrame(scores)
    metrics.to_csv(COMPARISON_DIR / 'current_model_metrics.csv', index=False, encoding='utf-8-sig')
    wide = metrics.pivot(index=['country', 'horizon'], columns='version', values=['n', 'RMSE', 'MAE', 'MSE', 'Cor2', 'MAPE', 'R2'])
    wide.columns = [f'{metric}_{version}' for metric, version in wide.columns]
    wide.reset_index().to_csv(COMPARISON_DIR / 'current_baseline_service.csv', index=False, encoding='utf-8-sig')
    improvements = wide.reset_index().copy()
    for metric in ['RMSE', 'MAE', 'MAPE']:
        improvements[f'{metric}_improvement_pct'] = 100 * (1 - improvements[f'{metric}_service'] / improvements[f'{metric}_baseline'])
    improvements['R2_change'] = improvements.R2_service - improvements.R2_baseline
    improvements.to_csv(COMPARISON_DIR / 'fixed_split_improvements.csv', index=False, encoding='utf-8-sig')
    summary = wide.groupby('country')[[f'{metric}_{version}' for metric in ['MAE', 'MAPE'] for version in ['baseline', 'service']]].mean()
    summary.columns = ['baseline_MAE', 'service_MAE', 'baseline_MAPE', 'service_MAPE']
    for metric in ['MAE', 'MAPE']:
        summary[f'{metric}_improvement_pct'] = 100 * (1 - summary[f'service_{metric}'] / summary[f'baseline_{metric}'])
    summary.reindex(COUNTRIES).to_csv(COMPARISON_DIR / 'fixed_split_country_summary.csv', encoding='utf-8-sig')
    keys = ['district_code', 'district_name', 'country', 'horizon']
    frames = [pd.read_csv(RESULTS / version / f'{version}_metrics.csv', dtype={'district_code': str}).drop(columns='version') for version in ('baseline', 'service')]
    local = frames[0].merge(frames[1], on=keys, suffixes=('_baseline', '_service'), validate='one_to_one')
    assert len(local) == 240 and local.n_baseline.eq(local.n_service).all()
    local['MAPE_improvement_pp'] = local.MAPE_baseline - local.MAPE_service
    local.to_csv(COMPARISON_DIR / 'district_comparison.csv', index=False, encoding='utf-8-sig')
    font = next((path for path in font_manager.findSystemFonts() if 'NotoSansCJK' in path or 'NanumGothic' in path), None)
    if font:
        plt.rcParams['font.family'] = font_manager.FontProperties(fname=font).get_name()
    plt.rcParams['axes.unicode_minus'] = False
    matrix = local[local.horizon.eq(1)].pivot(index='district_code', columns='country', values='MAPE_service').reindex(index=DISTRICTS, columns=COUNTRIES)
    fig, axis = plt.subplots(figsize=(11, 12), layout='constrained')
    heat = axis.imshow(matrix, cmap='YlOrRd', vmin=0, vmax=matrix.to_numpy().max(), aspect='auto')
    axis.set_xticks(range(5), COUNTRIES)
    axis.xaxis.tick_top()
    axis.set_yticks(range(16), [DISTRICTS[code] for code in matrix.index])
    for row in range(16):
        for column in range(5):
            value = matrix.iloc[row, column]
            axis.text(column, row, f'{value:.1f}%', ha='center', va='center', color='white' if value > matrix.to_numpy().max() * .6 else '#263747')
    fig.colorbar(heat, ax=axis, label='MAPE (%)', shrink=.8)
    axis.set_title('service · 구군×국가별 자체 예측 오차 · 1개월 후', fontsize=17, pad=35)
    fig.savefig(COMPARISON_DIR / 'district_mape_1m.png', dpi=150)
    plt.close(fig)
    report = metrics[['version', 'country', 'horizon', 'n', 'RMSE', 'MAE', 'MSE', 'Cor2', 'MAPE']].to_string(index=False)
    (COMPARISON_DIR / 'results.txt').write_text(report + '\nCity scores use summed counts from all 16 districts, not mean district errors.\n', encoding='utf-8')
    print(report)


if __name__ == '__main__':
    compare()
