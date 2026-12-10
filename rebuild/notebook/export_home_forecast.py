"""Publish the three city totals from the service models' unadjusted forecasts."""
import json
import math
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "frontend/public/data"


def export_home_forecast(folder=None, output=None):
    folder = Path(folder) if folder is not None else DATA / "forecast"
    output = Path(output) if output is not None else DATA / "home-forecast.json"
    config = json.loads((folder / "config.json").read_text(encoding="utf-8"))
    assert len(config["districts"]) == 16
    total = [0.0, 0.0, 0.0]
    origin_actual = 0.0
    for code in config["districts"]:
        bundle = json.loads((folder / f"{code}.json").read_text(encoding="utf-8"))
        assert bundle["district_code"] == code and bundle["origin_month"] == config["origin_month"]
        assert bundle["model"] == config["model"]
        market = bundle["countries"]["all"]
        assert market["history"][-1]["month"] == config["origin_month"]
        origin_actual += market["history"][-1]["count"]
        assert len(market["forecasts"]) == 3
        for index, row in enumerate(market["forecasts"]):
            assert row["horizon"] == index + 1 and row["month"] == config["months"][index]
            assert math.isfinite(row["baseline"]) and row["baseline"] >= 0
            total[index] += row["baseline"]
    document = {"origin_month": config["origin_month"], "origin_actual_count": origin_actual,
                "model": config["model"], "district_count": 16,
                "aggregation": "Sum of all 16 district all-nationality baselines, including other nationalities; no scenario edits",
                "forecasts": [{"horizon": index + 1, "month": month, "count": total[index]} for index, month in enumerate(config["months"])]}
    output.write_text(json.dumps(document, ensure_ascii=False, indent=2, allow_nan=False), encoding="utf-8")
    print(json.dumps(document, ensure_ascii=False))


if __name__ == "__main__":
    export_home_forecast()
