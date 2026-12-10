"""Country-only annual overlays after summing the 16 independent district models."""
from model_common import (
    RESULTS, DATA_DIR, COUNTRIES, DISTRICTS, TEST_START, TEST_END,
    aggregate_district_predictions,
)
import json
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.ticker import MaxNLocator, StrMethodFormatter
import numpy as np
import pandas as pd

OUT = RESULTS / "country_trends"
CODES = dict(zip(COUNTRIES, ["TW", "US", "JP", "CN", "ALL"]))
YEAR_STYLES = ["#9BBFDF", "#568DBD", "#235A87", "#A51D38"]
FORECAST_STYLES = ["#D94A4F", "#E98763", "#B85B82"]


def load_data():
    raw = pd.read_csv(DATA_DIR / "monthly_counts.csv", dtype={"district_code": str}, parse_dates=["target_date"])
    assert not raw.duplicated(["district_code", "country", "target_date"]).any()
    history = raw.groupby(["country", "target_date"], as_index=False).agg(
        actual_count=("actual_count", lambda x: x.sum(min_count=len(DISTRICTS))),
        observed_districts=("actual_count", "count"),
        zero_filled_cells=("zero_filled_cells", "sum"),
    )
    calendar = pd.date_range(f"{TEST_END.year-3}-01-01", f"{TEST_END.year}-12-01", freq="MS")
    grid = pd.MultiIndex.from_product([COUNTRIES, calendar], names=["country", "target_date"]).to_frame(index=False)
    history = grid.merge(history, on=["country", "target_date"], how="left", validate="one_to_one")
    history["year"] = history.target_date.dt.year
    history["month"] = history.target_date.dt.month
    predictions = []
    for version in ("baseline", "service"):
        source = pd.read_csv(RESULTS / version / f"{version}_predictions.csv", dtype={"district_code": str},
                             parse_dates=["target_date", "origin_date", "train_end"])
        # Sum reconstructed counts, never growth rates or model errors.
        summed, _ = aggregate_district_predictions(source)
        saved = pd.read_csv(RESULTS / version / f"{version}_aggregated_predictions.csv", parse_dates=["target_date"])
        keys = ["version", "country", "horizon", "target_date"]
        matched = summed.merge(saved, on=keys, suffixes=("", "_saved"), validate="one_to_one")
        assert len(matched) == len(saved) == len(summed)
        assert np.allclose(matched.predicted_count, matched.predicted_count_saved)
        assert np.allclose(matched.actual_count, matched.actual_count_saved)
        actual_check = summed.merge(history[["country", "target_date", "actual_count"]], on=["country", "target_date"], suffixes=("", "_raw"), validate="many_to_one")
        assert np.allclose(actual_check.actual_count, actual_check.actual_count_raw)
        predictions.append(summed)
    forecasts = pd.concat(predictions, ignore_index=True)
    history.to_csv(OUT / "actual_history.csv", index=False, encoding="utf-8-sig")
    forecasts.to_csv(OUT / "prediction_data.csv", index=False, encoding="utf-8-sig")
    return history, forecasts



def draw(history, predictions, country, version):
    year = TEST_END.year
    actual = history[history.country.eq(country)]
    pred = predictions[predictions.country.eq(country) & predictions.version.eq(version)]
    fig, axis = plt.subplots(figsize=(15, 7.2))
    fig.subplots_adjust(left=.09, right=.98, top=.88, bottom=.30)
    for i, history_year in enumerate(range(year-3, year+1)):
        series = actual[actual.year.eq(history_year)].sort_values("month")
        axis.plot(series.month, series.actual_count, color=YEAR_STYLES[i],
                  marker="o", markersize=6, linewidth=2.8 if history_year == year else 2,
                  label=f"{history_year}년 실제")
    for i, horizon in enumerate((1, 2, 3)):
        frame = pred[pred.horizon.eq(horizon)].set_index("target_date")
        frame = frame.reindex(pd.date_range(TEST_START, TEST_END, freq="MS"))
        axis.plot(frame.index.month, frame.predicted_count, color=FORECAST_STYLES[i],
                  linestyle="--", marker=["s", "^", "D"][i], markersize=7,
                  linewidth=2.4, label=f"{year}년 {horizon}개월 앞 예측")
    axis.set_title(f"{country} · 부산 전체(구군 합산) 월별 실제 및 예측 비교 [{version}]", fontsize=19, pad=18)
    axis.set_xlabel("월", fontsize=15, labelpad=9)
    axis.set_ylabel("방문건수 (건)", fontsize=15, labelpad=10)
    axis.tick_params(axis="both", labelsize=13)
    axis.set_xticks(range(1, 13), [f"{m}월" for m in range(1, 13)])
    axis.set_xlim(.65, 12.35)
    axis.set_ylim(bottom=0)
    axis.yaxis.set_major_formatter(StrMethodFormatter("{x:,.0f}"))
    axis.yaxis.set_major_locator(MaxNLocator(nbins=7))
    axis.grid(axis="y", alpha=.25)
    handles, labels = axis.get_legend_handles_labels()
    legend_style = dict(loc="center", frameon=False, fontsize=16,
                        handlelength=2.6, handletextpad=.7, columnspacing=1.8, markerscale=1.3)
    fig.legend(handles[:3], labels[:3], ncol=3, bbox_to_anchor=(.535, .14), **legend_style)
    fig.legend(handles[3:], labels[3:], ncol=4, bbox_to_anchor=(.535, .065), **legend_style)
    fig.savefig(OUT / f"{CODES[country]}_{version}.png", dpi=160, facecolor="white")
    plt.close(fig)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    plt.style.use("default")
    font = next((p for p in font_manager.findSystemFonts() if "NotoSansCJK" in p or "NanumGothic" in p), None)
    if font:
        plt.rcParams["font.family"] = font_manager.FontProperties(fname=font).get_name()
    plt.rcParams["axes.unicode_minus"] = False
    history, predictions = load_data()
    for country in COUNTRIES:
        for version in ("baseline", "service"):
            draw(history, predictions, country, version)
        print(f"Saved {country} baseline/service Matplotlib PNGs", flush=True)
    (OUT / "metadata.json").write_text(json.dumps({
        "renderer": "matplotlib", "format": "PNG", "figures": 10,
        "style": {"historical_years": YEAR_STYLES[:3], "current_year": YEAR_STYLES[3],
                  "forecasts": FORECAST_STYLES, "legend": "bottom, two rows, 16pt"},
        "scope": "16 independent district forecasts summed by country",
        "markets": COUNTRIES, "versions": ["baseline", "service"],
        "evaluation": "Fixed training 2023-2025 (service Taiwan/US/Japan: 2024-2025); 1m Jan-Aug 2026, 2m Feb-Aug, 3m Mar-Aug; no refitting",
        "zero_completion": "Absent nationality cells within observed district-month groups are zero-completed; entire unobserved months remain missing.",
        "unit": "visit counts", "years": list(range(TEST_END.year-3, TEST_END.year+1)),
    }, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
