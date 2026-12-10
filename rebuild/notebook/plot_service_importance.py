"""One chart of equally weighted importance across the 240 saved service models."""
import json
import joblib
import numpy as np
import pandas as pd
from model_common import MODEL_DIR, RESULTS, DISTRICTS, COUNTRIES
import matplotlib.pyplot as plt
from matplotlib import font_manager
from service import SERVICE_FEATURES
from export_forecast_simulation import FEATURE_LABELS

OUT = RESULTS / "service"


def main():
    rows = []
    for district in DISTRICTS:
        bundle = joblib.load(MODEL_DIR / "service" / f"{district}.joblib")
        assert set(bundle) == {(country, horizon) for country in COUNTRIES for horizon in (1, 2, 3)}
        for (country, horizon), record in bundle.items():
            assert record["features"] == SERVICE_FEATURES
            weights = record["model"].named_steps["randomforestregressor"].feature_importances_
            assert len(weights) == 26 and np.isclose(weights.sum(), 1)
            rows.extend({"district_code": district, "country": country, "horizon": horizon,
                         "feature": feature, "importance": float(weight)}
                        for feature, weight in zip(SERVICE_FEATURES, weights))
    raw = pd.DataFrame(rows)
    summary = raw.groupby("feature").importance.agg(model_count="size", mean="mean", std="std", minimum="min", maximum="max").reset_index()
    assert summary.model_count.eq(240).all() and np.isclose(summary["mean"].sum(), 1)
    summary["label"] = summary.feature.map(FEATURE_LABELS)
    for column in ["mean", "std", "minimum", "maximum"]:
        summary[f"{column}_pct"] = summary[column] * 100
    summary = summary.sort_values("mean", ascending=False).reset_index(drop=True)
    OUT.mkdir(parents=True, exist_ok=True)
    summary.to_csv(OUT / "service_importance_summary.csv", index=False, encoding="utf-8-sig")

    font = next((path for path in font_manager.findSystemFonts() if "NotoSansCJK" in path or "NanumGothic" in path), None)
    if font:
        plt.rcParams["font.family"] = font_manager.FontProperties(fname=font).get_name()
    plt.rcParams["axes.unicode_minus"] = False
    fig, axis = plt.subplots(figsize=(13, 13), facecolor="white")
    fig.subplots_adjust(left=.36, right=.95, top=.89, bottom=.09)
    values = summary.mean_pct.to_numpy()
    colors = ["#087fba" if index < 5 else "#adc9dd" for index in range(len(summary))]
    bars = axis.barh(np.arange(len(summary)), values, height=.65, color=colors)
    axis.set_yticks(np.arange(len(summary)), summary.label, fontsize=11)
    axis.invert_yaxis()
    axis.set_xlim(0, max(values) * 1.18)
    axis.set_xlabel("모델별 중요도의 평균 (%)", fontsize=12, labelpad=14, color="#526d80")
    axis.tick_params(axis="both", length=0, colors="#34546c")
    axis.grid(axis="x", color="#e6edf2", linewidth=.8)
    axis.set_axisbelow(True)
    for spine in axis.spines.values():
        spine.set_visible(False)
    for bar, value in zip(bars, values):
        axis.text(value + max(values) * .015, bar.get_y() + bar.get_height() / 2, f"{value:.2f}%", va="center", color="#23465c", fontsize=10)
    fig.suptitle("서비스 모델 전체 변수 중요도", fontsize=23, fontweight="bold", color="#12344b", y=.97)
    fig.text(.5, .93, "16개 구군 × 5개 대상 × 3개 예측 시점 = 240개 모델", ha="center", fontsize=13, color="#688294")
    fig.text(.5, .025, "저장된 최종 모델의 Random Forest 중요도를 동일 가중치로 평균 · 26개 변수 개별 표시", ha="center", fontsize=10, color="#688294")
    fig.savefig(OUT / "service_importance_summary.png", dpi=170, facecolor="white")
    plt.close(fig)
    (OUT / "service_importance_summary_metadata.json").write_text(json.dumps({
        "source": "models/service/*.joblib: final models used by the service",
        "model_count": 240, "feature_count": 26, "aggregation": "equal-weight arithmetic mean across all models",
        "importance": "Random Forest impurity importance for year-over-year growth prediction",
        "lag_grouping": False, "sum_mean_importance": float(summary["mean"].sum()),
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(summary[["label", "mean_pct"]].head(5).to_string(index=False))
    print(f"Saved one 26-variable chart and summary CSV to {OUT}")


if __name__ == "__main__":
    main()
