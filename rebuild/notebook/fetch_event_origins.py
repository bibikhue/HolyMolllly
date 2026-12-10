"""Resolve source-provider provenance for MICE event IDs (public read-only API)."""
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
import json
import math
import ssl
import time
import urllib.parse
import urllib.request
import pandas as pd
from model_common import ROOT
from feature_data import DATA


def main():
    context = ssl.create_default_context()
    for certificate in (ROOT / "frontend/server/certs").glob("*.pem"):
        context.load_verify_locations(cafile=str(certificate))
    cache = DATA / "mice_origin_cache"
    cache.mkdir(exist_ok=True)

    def month_source(provider, month):
        records = []
        page = 1
        total = None
        while total is None or page <= math.ceil(total / 12):
            path = cache / f"{provider}_{month}_{page}.json"
            if path.exists():
                result = json.loads(path.read_text())
            else:
                parameters = {"searchSdt": "", "searchEdt": "", "searchYr": month[:4], "searchMm": month[4:],
                              "searchTxt": "", "linkInstCd": provider, "mode": "list", "listEvntSeCd": "", "listPage": str(page)}
                request = urllib.request.Request("https://www.busanmice.or.kr/portal/evntInfo/list/data.do",
                                                 data=urllib.parse.urlencode(parameters).encode(), headers={"User-Agent": "Mozilla/5.0"})
                time.sleep(.15)
                with urllib.request.urlopen(request, context=context, timeout=25) as response:
                    result = json.load(response)
                path.write_text(json.dumps(result, ensure_ascii=False))
            total = int(result["totalCnt"])
            records.extend({"event_id": int(row["idx"]), "provider": provider,
                            "source_place": row.get("evntPlcNm"), "query_month": month} for row in result["dataList"])
            page += 1
        return records

    tasks = [(provider, month.strftime("%Y%m")) for provider in ["evntInfoBexco", "evntInfoBpex"]
             for month in pd.date_range("2023-01-01", "2026-08-01", freq="MS")]
    records = []
    with ThreadPoolExecutor(max_workers=3) as executor:
        jobs = {executor.submit(month_source, *args): args for args in tasks}
        for number, job in enumerate(as_completed(jobs), 1):
            records.extend(job.result())
            if number % 16 == 0:
                print(f"Provider-month queries {number}/{len(tasks)}", flush=True)
    pd.DataFrame(records).drop_duplicates().to_csv(DATA / "event_origin_providers.csv", index=False, encoding="utf-8-sig")
    print(f"Saved source provenance for {len(set(row['event_id'] for row in records))} event IDs", flush=True)


if __name__ == "__main__":
    main()
