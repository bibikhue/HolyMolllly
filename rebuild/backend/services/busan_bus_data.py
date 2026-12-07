"""Busan BIMS API client and an atomic, key-free routing snapshot.

API reference: https://www.data.go.kr/data/15092750/openapi.do
Run from backend: python -m services.busan_bus_data
"""
from __future__ import annotations

import json
import os
import re
import threading
import tempfile
import time
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from functools import lru_cache
from pathlib import Path
from urllib.parse import unquote

import requests

BASE_URL = "https://apis.data.go.kr/6260000/BusanBIMS"
REBUILD_ROOT = Path(__file__).resolve().parents[2]
_request_lock = threading.Lock()
_last_request = 0.0
_refresh_lock = threading.Lock()
_refresh_running = False
_last_refresh_attempt = float("-inf")


def snapshot_path():
    return Path(os.getenv("BUSAN_BUS_SNAPSHOT_PATH", str(REBUILD_ROOT / ".bus-data/busan-bus.json")))


def load_local_env():
    # Explicit path: do not search the parent project or depend on the cwd.
    from dotenv import load_dotenv
    load_dotenv(REBUILD_ROOT / ".env", override=False)


class BusAPIError(ValueError):
    pass


def _atomic_json_write(path, content):
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent,
                                         prefix=path.name, suffix=".tmp", delete=False) as stream:
            temporary = Path(stream.name)
            json.dump(content, stream, ensure_ascii=False)
        temporary.replace(path)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def api_items(operation, key, **parameters):
    global _last_request
    for attempt in range(3):
        with _request_lock:
            delay = 0.3 - (time.monotonic() - _last_request)
            if delay > 0:
                time.sleep(delay)
            _last_request = time.monotonic()
        try:
            response = requests.get(
                f"{BASE_URL}/{operation}",
                params={"serviceKey": unquote(key), **parameters}, timeout=(5, 25),
            )
            response.raise_for_status()
            root = ET.fromstring(response.content)
            break
        except (requests.RequestException, ET.ParseError):
            if attempt == 2:
                # Requests errors contain the full URL, including the credential.
                raise BusAPIError(f"{operation}: 부산 버스 API 연결 또는 응답 오류") from None
    code = root.findtext(".//resultCode")
    if code == "03":
        return [], "0"
    if code not in {"00", "0000", "0"}:
        raise BusAPIError(f"{operation}: 부산 버스 API 인증·응답 확인 필요 (코드 {code or '없음'})")
    items = [{child.tag.lower(): (child.text or "").strip() for child in item} for item in root.findall(".//item")]
    return items, root.findtext(".//totalCount")


def normalize_snapshot(stops, routes):
    """Use stop-master coordinates, never the live vehicle GPS in route rows."""
    master, by_ars = {}, {}
    for row in stops:
        try:
            identifier = row["bstopid"]
            lat, lon = float(row["gpsy"]), float(row["gpsx"])
            if not identifier or not (33 <= lat <= 39 and 124 <= lon <= 132):
                continue
            master[identifier] = {"id": identifier, "name": row["bstopnm"], "latitude": lat, "longitude": lon}
            if row.get("arsno"):
                by_ars[row["arsno"].zfill(5)] = identifier
        except (KeyError, TypeError, ValueError):
            continue
    normalized, skipped = [], []
    for info, rows in routes:
        ordered = sorted(rows, key=lambda row: int(row.get("bstopidx") or 0))
        sequence = []
        complete = True
        for row in ordered:
            if row.get("nodekn") not in {None, "", "3"}:
                continue
            identifier = row.get("nodeid")
            if identifier not in master:
                identifier = by_ars.get(row.get("arsno", "").zfill(5))
            if not identifier:
                # Do not invent a shortcut across an unresolved stop.
                complete = False
                break
            if not sequence or sequence[-1] != identifier:
                sequence.append(identifier)
        if complete and len(sequence) >= 2:
            normalized.append({"id": info["lineid"], "name": info.get("buslinenum", ""),
                               "info": info, "stops": sequence})
        else:
            skipped.append(info.get("buslinenum", info.get("lineid", "")))
    if not master or not normalized:
        raise BusAPIError("경로 계산에 사용할 정류장·노선 데이터가 없습니다.")
    return {"version": 1, "source": BASE_URL, "synced_at": datetime.now(timezone.utc).isoformat(),
            "stops": master, "routes": normalized, "excluded_routes": skipped}


def sync_snapshot(key):
    raw_directory = snapshot_path().parent / "raw"
    raw_directory.mkdir(parents=True, exist_ok=True)
    stops, page = [], 1
    while True:
        items, total = api_items("busStopList", key, pageNo=page, numOfRows=1000)
        stops.extend(items)
        if not items or (total is not None and len(stops) >= int(total)):
            break
        page += 1
        if page > 100:
            raise BusAPIError("정류장 페이지 응답이 올바르지 않습니다.")
    infos, _ = api_items("busInfo", key)
    if not infos:
        raise BusAPIError("노선 목록을 받지 못했습니다.")

    def fetch(info):
        if not str(info["lineid"]).isdigit():
            raise BusAPIError("버스 노선 ID 응답이 올바르지 않습니다.")
        path = raw_directory / f"{info['lineid']}.json"
        try:
            if time.time() - path.stat().st_mtime < 86400:
                return info, json.loads(path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            pass
        rows, _ = api_items("busInfoByRouteId", key, lineid=info["lineid"])
        _atomic_json_write(path, rows)
        return info, rows

    with ThreadPoolExecutor(max_workers=4) as executor:
        routes = list(executor.map(fetch, infos))
    snapshot = normalize_snapshot(stops, routes)
    path = snapshot_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    _atomic_json_write(path, snapshot)
    _read_snapshot.cache_clear()
    return snapshot


@lru_cache(maxsize=2)
def _read_snapshot(path, modified):
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    if data.get("version") != 1 or not data.get("stops") or not data.get("routes"):
        raise ValueError("Invalid bus snapshot")
    return data


def routing_snapshot():
    path = snapshot_path()
    try:
        data = _read_snapshot(str(path), path.stat().st_mtime_ns)
        age = datetime.now(timezone.utc) - datetime.fromisoformat(data["synced_at"])
        if age.total_seconds() > 86400:
            _refresh_in_background()
        if age.total_seconds() > 7 * 86400:
            return None, "stale"
        return data, "ready"
    except (OSError, ValueError, KeyError, TypeError):
        _refresh_in_background()
        return None, "unavailable"


def _refresh_in_background():
    global _refresh_running, _last_refresh_attempt
    key = os.getenv("OPEN_API_KEY", "").strip()
    if not key:
        return
    with _refresh_lock:
        if _refresh_running or time.monotonic() - _last_refresh_attempt < 3600:
            return
        _refresh_running = True
        _last_refresh_attempt = time.monotonic()

    def refresh():
        global _refresh_running
        try:
            sync_snapshot(key)
        except (BusAPIError, OSError, ValueError):
            # Keep the last usable snapshot; routing reports missing/stale data.
            pass
        finally:
            with _refresh_lock:
                _refresh_running = False

    threading.Thread(target=refresh, name="busan-bus-refresh", daemon=True).start()


def headway_minutes(info, weekday, minute):
    holiday = weekday in {"토요일", "일요일", "공휴일"}
    hour = (minute % 1440) // 60
    field = "headwayholi" if holiday else "headwaypeak" if 7 <= hour < 9 or 17 <= hour < 19 else "headwaynorm"
    for value in (info.get(field, ""), info.get("headway", "")):
        values = [int(n) for n in re.findall(r"\d+", value or "")]
        if values and all(0 < n <= 240 for n in values):
            return max(values)
    return None


if __name__ == "__main__":
    load_local_env()
    key = os.getenv("OPEN_API_KEY", "").strip()
    if not key:
        raise SystemExit("rebuild/.env 또는 실행 환경에 OPEN_API_KEY를 설정해 주세요.")
    try:
        data = sync_snapshot(key)
    except BusAPIError as error:
        raise SystemExit(str(error)) from None
    print(f"부산 버스 동기화: 정류장 {len(data['stops'])}개, 노선 {len(data['routes'])}개, 제외 {len(data['excluded_routes'])}개")
