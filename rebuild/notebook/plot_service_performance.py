"""Export one 9:7 grouped bar chart per service performance metric."""
from model_common import RESULTS, COUNTRIES, DISTRICTS, calculate_metrics, validation_dates
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from matplotlib import font_manager
from sklearn.metrics import r2_score

OUT = RESULTS / "service"


def main():
    source = pd.read_csv(OUT / "service_aggregated_predictions.csv", parse_dates=["target_date"])
    rows = []
    for country in COUNTRIES:
        for horizon in (1, 2, 3):
            group = source[source.country.eq(country) & source.horizon.eq(horizon)].sort_values("target_date")
            assert len(group) == len(validation_dates(horizon)) and group.district_n.eq(len(DISTRICTS)).all()
            metrics = calculate_metrics(group)
            rows.append({"country": country, "horizon": horizon, "n": len(group),
                         **{key: metrics[key] for key in ["MAE", "RMSE", "MAPE"]},
                         "R2": r2_score(group.actual_count, group.predicted_count)})
    performance = pd.DataFrame(rows)
    performance.to_csv(OUT / "service_performance.csv", index=False, encoding="utf-8-sig")
    font = next((path for path in font_manager.findSystemFonts() if "NotoSansCJK" in path or "NanumGothic" in path), None)
    if font:
        plt.rcParams["font.family"] = font_manager.FontProperties(fname=font).get_name()
    plt.rcParams["axes.unicode_minus"] = False
    panels = [("MAE", 10000, "MAE (만 명)"),
              ("RMSE", 10000, "RMSE (만 명)"),
              ("MAPE", 1, "MAPE (%)"),
              ("R2", 1, "R²")]
    colors = ["#2878f0", "#f2a145", "#30a690"]
    y = np.arange(len(COUNTRIES))
    for metric, scale, title in panels:
        fig, axis = plt.subplots(figsize=(9, 7), facecolor="white")
        fig.subplots_adjust(left=.17, right=.93, top=.80, bottom=.13)
        matrix = performance.pivot(index="country", columns="horizon", values=metric).reindex(index=COUNTRIES, columns=[1, 2, 3]) / scale
        for index, horizon in enumerate((1, 2, 3)):
            values = matrix[horizon].to_numpy()
            bars = axis.barh(y + (index - 1) * .25, values, height=.19, color=colors[index], label=f"{horizon}개월 후", zorder=3)
            labels = [f"{value:.3f}" if metric == "R2" else f"{value:.2f}" for value in values]
            axis.bar_label(bars, labels=labels, padding=6, fontsize=14, color="#23465c")
        maximum = float(matrix.to_numpy().max())
        minimum = min(0, float(matrix.to_numpy().min()) * 1.2)
        axis.set_xlim(minimum, 1 if metric == "R2" else maximum * 1.25)
        axis.set_yticks(y, ["전체" if country == "외국인 전체" else country for country in COUNTRIES], fontsize=18, color="#23465c")
        axis.invert_yaxis()
        axis.tick_params(axis="y", length=0, pad=12)
        axis.tick_params(axis="x", length=0, labelsize=14, colors="#526d80", pad=10)
        axis.grid(axis="x", color="#e5edf3", linewidth=.8, zorder=0)
        axis.set_axisbelow(True)
        axis.spines[["top", "right", "left"]].set_visible(False)
        axis.spines["bottom"].set_color("#d6e1e9")
        axis.axvline(0, color="#d6e1e9", linewidth=.8)
        fig.suptitle(title, fontsize=26, fontweight="bold", color="#12344b", y=.985)
        handles, labels = axis.get_legend_handles_labels()
        fig.legend(handles, labels, loc="upper center", bbox_to_anchor=(.54, .915), ncol=3, frameon=False, fontsize=14, handlelength=1.2, columnspacing=1.5)
        output = OUT / f"service_performance_{metric}.png"
        fig.savefig(output, dpi=220, facecolor="white")
        plt.close(fig)
        print(f"Saved {output.name}: 1980 × 1540 (9:7)")
    (OUT / "service_performance.png").unlink(missing_ok=True)


if __name__ == "__main__":
    main()
