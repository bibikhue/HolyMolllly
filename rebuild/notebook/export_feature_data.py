"""Read-only public tourism aggregates from the local DB; no credentials printed."""
from pathlib import Path
import hashlib
import json
import subprocess
import pandas as pd

OUT = Path(__file__).resolve().parent / "results" / "service_inputs"
QUERIES = {
    "events": """SELECT DISTINCT JSON_OBJECT('event_id',event_id,'event_type',event_type_nm,'event_name',event_nm,
        'place',place_nm,'start_date',start_date,'end_date',end_date) FROM mice_events""",
    "places": """SELECT JSON_OBJECT('name',place_nm,'district_code',sgg_cd,'address',address) FROM tourism_places""",
}


def export():
    OUT.mkdir(parents=True, exist_ok=True)
    shell = 'MYSQL_PWD="${MYSQL_PASSWORD:-${MARIADB_PASSWORD:-}}" exec mariadb --user="${MYSQL_USER:-${MARIADB_USER:-hm_user}}" --database="${MYSQL_DATABASE:-${MARIADB_DATABASE:-hm_db}}" --batch --skip-column-names --raw'
    manifest = {}
    for name, query in QUERIES.items():
        result = subprocess.run(["docker", "exec", "-i", "holymolly-db-1", "sh", "-c", shell],
                                input=query + ";\n", text=True, capture_output=True, check=True)
        frame = pd.DataFrame([json.loads(line) for line in result.stdout.splitlines() if line.strip()])
        path = OUT / f"{name}.csv"
        frame.to_csv(path, index=False, encoding="utf-8-sig")
        manifest[name] = {"rows": len(frame), "sha256": hashlib.sha256(path.read_bytes()).hexdigest()}
        print(name, len(frame), flush=True)
    (OUT / "export_manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")


if __name__ == "__main__":
    export()
