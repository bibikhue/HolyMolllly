"""Plot actual / independent-district baseline / independent-district service.

One five-market figure per district/horizon, plus complete city sums.
Existing city-model and pooled-country experiments are not used here.
"""
from model_common import (
    HERE, RESULTS, DATA_DIR, DISTRICTS, COUNTRIES, TEST_START, TEST_END,
    calculate_metrics,
)

import argparse
import html
import json
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.ticker import MaxNLocator
import numpy as np
import pandas as pd

OUT = RESULTS / "visualizations"
PALETTE = {"actual_count": "#d8e1ec", "baseline_count": "#ffa04c", "service_count": "#7341a4"}


def load_predictions(aggregate=False):
    keys = ["country", "horizon", "target_date"]
    if not aggregate:
        keys.insert(0, "district_code")
    tables = []
    for version in ("baseline", "service"):
        suffix = "aggregated_predictions" if aggregate else "predictions"
        path = RESULTS / version / f"{version}_{suffix}.csv"
        frame = pd.read_csv(path, dtype={"district_code": str}, parse_dates=["target_date"])
        columns = keys + ["actual_count", "prev_year_count", "predicted_count", "predicted_growth_pct"]
        frame = frame[columns].rename(columns={"predicted_count": f"{version}_count", "predicted_growth_pct": f"{version}_growth_pct"})
        if tables:
            matched = tables[0].merge(frame, on=keys, how="outer", suffixes=("", "_check"), indicator=True, validate="one_to_one")
            assert matched._merge.eq("both").all()
            assert np.allclose(matched.actual_count, matched.actual_count_check)
            assert np.allclose(matched.prev_year_count, matched.prev_year_count_check)
            tables[0] = matched.drop(columns=["actual_count_check", "prev_year_count_check", "_merge"])
        else:
            tables.append(frame)
    return tables[0]


def prepare_chart_data():
    raw = pd.read_csv(DATA_DIR / "monthly_counts.csv", dtype={"district_code": str}, parse_dates=["target_date"])
    local = load_predictions()
    city = load_predictions(aggregate=True)
    dates = pd.date_range(TEST_START, TEST_END, freq="MS")
    grid = pd.MultiIndex.from_product([DISTRICTS, COUNTRIES, [1, 2, 3], dates], names=["district_code", "country", "horizon", "target_date"]).to_frame(index=False)
    city_grid = pd.MultiIndex.from_product([COUNTRIES, [1, 2, 3], dates], names=["country", "horizon", "target_date"]).to_frame(index=False)
    city_actuals = raw.groupby(["country", "target_date"], as_index=False).agg(
        actual_count=("actual_count", lambda x: x.sum(min_count=len(DISTRICTS))),
    )
    charts = []
    for grid_frame, prediction, actuals, keys in (
        (grid, local, raw, ["district_code", "country", "target_date"]),
        (city_grid, city, city_actuals, ["country", "target_date"]),
    ):
        # Keep all eight calendar months. Missing counts stay missing rather than
        # being drawn as zero or squeezing the x-axis into a shorter calendar.
        frame = grid_frame.merge(actuals[keys + ["actual_count"]], on=keys, how="left", validate="many_to_one")
        prediction = prediction.rename(columns={"actual_count": "evaluated_actual_count"})
        frame = frame.merge(prediction, on=keys + ["horizon"], how="left", validate="one_to_one")
        valid = frame.evaluated_actual_count.notna()
        assert np.allclose(frame.loc[valid, "actual_count"], frame.loc[valid, "evaluated_actual_count"])
        frame = frame.drop(columns="evaluated_actual_count")
        frame["origin_date"] = [d - pd.DateOffset(months=int(h)) for d, h in zip(frame.target_date, frame.horizon)]
        for version in ("baseline", "service"):
            present = frame[f"{version}_count"].notna()
            assert np.allclose(frame.loc[present, f"{version}_count"], np.maximum(
                frame.loc[present, "prev_year_count"] * (1 + frame.loc[present, f"{version}_growth_pct"] / 100), 0))
        if "district_code" not in frame:
            frame["district_code"] = "BUSAN"
            frame["district_name"] = "부산 전체(구군 예측 합산)"
        else:
            frame["district_name"] = frame.district_code.map(DISTRICTS)
        charts.append(frame)
    charts[0].to_csv(OUT / "district_chart_data.csv", index=False, encoding="utf-8-sig")
    charts[1].to_csv(OUT / "busan_chart_data.csv", index=False, encoding="utf-8-sig")
    return pd.concat(charts, ignore_index=True)


def panel_metrics(frame):
    comparable = frame[["actual_count", "baseline_count", "service_count"]].notna().all(axis=1)
    values = frame.loc[comparable]
    result = {"n": len(values)}
    for version in ("baseline", "service"):
        result[version] = calculate_metrics(values[["actual_count", f"{version}_count"]].rename(columns={f"{version}_count": "predicted_count"}))["MAPE"]
    return result


def draw_figure(data, code, horizon):
    selected = data[data.district_code.eq(code) & data.horizon.eq(horizon)]
    region = selected.district_name.iloc[0]
    fig, axes = plt.subplots(3, 2, figsize=(14, 10), layout="constrained")
    metrics = []
    for axis, country in zip(axes.flat, COUNTRIES):
        frame = selected[selected.country.eq(country)].sort_values("target_date")
        assert len(frame) == 8
        x = np.arange(len(frame))
        for index, (column, label) in enumerate((("actual_count", "실제"), ("baseline_count", "baseline"), ("service_count", "service"))):
            axis.bar(x + (index - 1) * .25, frame[column] / 10000, width=.25,
                     color=PALETTE[column], label=label, zorder=3)
        axis.set_title(country, loc="left", fontsize=14, fontweight="bold", pad=10)
        axis.set_xticks(x, [f"{d.month}월" for d in frame.target_date])
        axis.set_ylim(bottom=0)
        axis.yaxis.set_major_locator(MaxNLocator(nbins=5))
        axis.grid(axis="y", color="#dee5ef", linewidth=.7, zorder=0)
        axis.set_axisbelow(True)
        axis.spines[["top", "right", "left"]].set_visible(False)
        axis.spines["bottom"].set_color("#d6dfea")
        axis.tick_params(axis="both", length=0)
        axis.set_ylabel("방문건수 (만 건)", fontsize=9)
        axis.legend(loc="upper left", fontsize=9, ncol=3, frameon=False)
        for position, (_, row) in enumerate(frame.iterrows()):
            if pd.isna(row.actual_count):
                axis.text(position, .025, "자료 없음", transform=axis.get_xaxis_transform(), ha="center", fontsize=8, color="#64748b", rotation=45)
            elif pd.isna(row.service_count):
                axis.text(position, .025, "예측 제외", transform=axis.get_xaxis_transform(), ha="center", fontsize=8, color="#64748b", rotation=45)
        scores = panel_metrics(frame)
        metrics.append([country, str(scores["n"]), f"{scores['baseline']:.2f}%", f"{scores['service']:.2f}%"])
    summary = axes.flat[-1]
    summary.axis("off")
    summary.set_title("동일 구군·국가·예측 시점의 MAPE 비교", loc="left", fontsize=12, pad=10)
    table = summary.table(cellText=metrics, colLabels=["대상", "평가 월 수", "baseline", "service"],
                          cellLoc="center", loc="upper center", bbox=[0, .27, 1, .65])
    table.auto_set_font_size(False)
    table.set_fontsize(10)
    for (row, col), cell in table.get_celld().items():
        cell.set_edgecolor("#e2e8f0")
        if row == 0:
            cell.set_facecolor("#f1f5f9")
    summary.text(0, .12, "2023~2025년 고정 학습 (서비스 대만·미국·일본: 2024년 시작) · 재학습 없음\n학습 종료 전 예측 기준월은 평가에서 제외합니다.",
                 transform=summary.transAxes, fontsize=9, color="#475569", va="center")
    fig.suptitle(f"{region} · {horizon}개월 후 예측\n실제 / baseline / service · 2026년 1~8월", fontsize=19)
    fig.supxlabel("전년 동월 대비 증감률을 방문건수로 복원한 결과 · 구군 합계에는 지역 간 중복 방문이 포함됩니다.", fontsize=10)
    output = OUT / (f"busan_{horizon}m.png" if code == "BUSAN" else f"districts/{code}_{horizon}m.png")
    fig.savefig(output, dpi=140)
    plt.close(fig)


def save_browser():
    options = '<option value="BUSAN">부산 전체(구군 예측 합산)</option>' + ''.join(
        f'<option value="{code}">{html.escape(name)}</option>' for code, name in DISTRICTS.items())
    template = '''<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>구군별 실제·baseline·service 비교</title><style>
body{margin:0;padding:24px;background:#f3f6fa;color:#18344b;font-family:system-ui,sans-serif}main{max-width:1400px;margin:auto}h1{font-size:24px}label{display:inline-flex;align-items:center;gap:10px;margin:0 16px 16px 0}select{padding:10px;border:1px solid #ccd6e0;border-radius:6px;font:inherit}img{width:100%;height:auto;background:white;border-radius:10px}p{line-height:1.7}a{color:#59339a}
</style><main><h1>구군별 실제 / baseline / service</h1><p>두 예측 모두 구군별 독립 모델입니다. 국가별 통합 학습 모델과 기존 부산 합산 모델은 이 그림에 포함하지 않았습니다.</p>
<label>지역<select id="district">OPTIONS</select></label><label>예측 시점<select id="horizon"><option value="1">1개월 후</option><option value="2">2개월 후</option><option value="3">3개월 후</option></select></label>
<p><a id="download" href="busan_1m.png" download>현재 그림 저장</a> · <a href="district_chart_data.csv">구군별 그래프 데이터 CSV</a> · <a href="busan_chart_data.csv">부산 합산 그래프 데이터 CSV</a></p>
<img id="chart" src="busan_1m.png" alt="부산 전체 1개월 후 실제·baseline·service 비교">
<p>평가 기간: 2026년 1~8월. 수집된 구군·월 안에서 빠진 국적 항목은 0으로 보완했습니다. 구군·월 전체 자료가 없으면 빈칸으로 유지합니다.</p></main>
<script>
const district=document.querySelector('#district'),horizon=document.querySelector('#horizon');
function render(){const code=district.value,h=horizon.value;const path=code==='BUSAN'?`busan_${h}m.png`:`districts/${code}_${h}m.png`;document.querySelector('#chart').src=path;document.querySelector('#chart').alt=`${district.selectedOptions[0].textContent} ${h}개월 후 실제·baseline·service 비교`;document.querySelector('#download').href=path;}
district.addEventListener('change',render);horizon.addEventListener('change',render);
</script></html>'''
    (OUT / "index.html").write_text(template.replace("OPTIONS", options), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--html-viewer", action="store_true", help="Optionally also write an HTML image selector")
    args = parser.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "districts").mkdir(exist_ok=True)
    font = next((p for p in font_manager.findSystemFonts() if "NotoSansCJK" in p or "NanumGothic" in p), None)
    if font:
        plt.rcParams["font.family"] = font_manager.FontProperties(fname=font).get_name()
    plt.rcParams["axes.unicode_minus"] = False
    data = prepare_chart_data()
    for code in ["BUSAN", *DISTRICTS]:
        for horizon in (1, 2, 3):
            draw_figure(data, code, horizon)
        print(f"Saved {code}: 1/2/3m actual / baseline / service figures", flush=True)
    if args.html_viewer:
        save_browser()
    (OUT / "metadata.json").write_text(json.dumps({
        "source": "independent district baseline/service only; archived sumation and pooled-country predictions excluded",
        "figure_count": 51, "district_count": 16, "markets": COUNTRIES,
        "horizons": [1, 2, 3], "evaluation": "Fixed training 2023-2025 (service Taiwan/US/Japan: 2024-2025); 2026 validation at origins on/after 2025-12; no refitting",
        "missing": "all eight months retained on x-axis; entire unobserved district-months remain missing",
        "zero_completion": "Absent nationality cells in observed district-month groups are zero-completed; entirely unobserved groups remain missing.",
        "series": ["actual", "baseline", "service"],
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"51 Matplotlib PNGs and chart data saved to {OUT}")


if __name__ == "__main__":
    main()
