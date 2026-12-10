"""Build the seven local-event features used by the current service models."""
import json
import re
import unicodedata
import numpy as np
import pandas as pd
from model_common import RESULTS, SOURCES, DISTRICTS

DATA = RESULTS / "service_inputs"
CONTROLS = [
    {"key": "mapped_meetings", "label": "회의·컨퍼런스", "unit": "건"},
    {"key": "mapped_exhibitions", "label": "전시회", "unit": "건"},
    {"key": "mapped_performances", "label": "공연·축제·이벤트", "unit": "건"},
    {"key": "mapped_event_days", "label": "총 개최일수", "unit": "일"},
    {"key": "mapped_weekend_days", "label": "주말 개최일수", "unit": "일"},
    {"key": "mapped_large_performances", "label": "대형 공연·행사", "unit": "건"},
    {"key": "mapped_capacity_days_log", "label": "공연 규모(객석×일수)", "unit": "객석·일", "transform": "log1p"},
]
EVENTS = [control["key"] for control in CONTROLS]


def normalize(value):
    if pd.isna(value):
        return ""
    value = re.sub(r"\(한[,，、].*?\)$", "", str(value))
    return re.sub(r"[\W_]+", "", unicodedata.normalize("NFKC", value)).casefold()


def make_venue_mapper(places):
    lookup = {}
    for row in places.itertuples():
        name = normalize(row.name)
        if name and str(row.district_code) in DISTRICTS:
            lookup.setdefault(name, set()).add(str(row.district_code))
    # Missing common venues, checked against their published address sources.
    manual = {
        "kbs부산홀": ("26500", "https://kbs.haneuln.com/"),
        "부산시민회관": ("26170", "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=85141"),
        "해운대문화회관": ("26350", "https://access.visitkorea.or.kr/ms/detail.do?cotId=384ab2bd-f6d5-4b3f-86ab-677d504125be"),
    }
    # The existing POI table provides these venue roots unambiguously.
    for root in ["소향씨어터", "부산문화회관", "금정문화회관", "영화의전당", "드림씨어터", "ktg상상마당부산", "쿠무다"]:
        norm = normalize(root)
        codes = set().union(*(codes for name, codes in lookup.items() if name.startswith(norm)))
        if len(codes) == 1:
            manual[norm] = (next(iter(codes)), "local tourism_places unique venue prefix")

    def locate(place):
        norm = normalize(place)
        if not norm:
            return None, "missing_place"
        exact = lookup.get(norm, set())
        if len(exact) == 1:
            return next(iter(exact)), "exact_POI"
        for alias, (code, source) in manual.items():
            if norm.startswith(alias):
                return code, source
        candidates = [(len(name), codes) for name, codes in lookup.items()
                      if len(name) >= 5 and name in norm and len(codes) == 1
                      and any(term in name for term in ["문화회관", "씨어터", "시어터", "영화의전당", "벡스코", "미술관", "공연장", "apec"])
                      and not any(term in name for term in ["호스텔", "카페", "커피", "음식", "갈비"])]
        if candidates:
            longest = max(length for length, _ in candidates)
            codes = set().union(*(codes for length, codes in candidates if length == longest))
            if len(codes) == 1:
                return next(iter(codes)), "longest_unique_POI_name"
        return None, "unresolved_venue"
    return locate


def provider_location(place, providers, known_district=None):
    """An event-ID provider can resolve a room; a room label alone cannot."""
    if len(providers) != 1:
        return known_district, None
    provider, venue = providers[0], normalize(place)
    if provider == "evntInfoBexco" and re.search(r"벡스코|전시장|회의실|컨벤션홀|오디토리움|누리마루", venue):
        district = "26350"
    elif provider == "evntInfoBpex" and re.search(r"bpex|부산항|컨퍼런스홀|이벤트홀|회의실|컨벤션", venue):
        district = "26170"
    else:
        return known_district, None
    if pd.notna(known_district) and known_district != district:
        return None, "conflicting_venue_and_provider"
    return district, f"event_ID_provider:{provider}"


def build_event_months(calendar):
    events = pd.read_csv(DATA / "events.csv")
    places = pd.read_csv(DATA / "places.csv", dtype={"district_code": str})
    concert = pd.read_csv(SOURCES / "부산_콘서트_일정_공연장규모코드.csv")
    concert["event_id"] = 2_100_000_000 + pd.to_numeric(concert["공연번호"])
    capacity = concert.set_index("event_id")["객석수_기준(명)"]
    if not capacity.index.is_unique:
        raise ValueError("Duplicate concert source IDs")
    locate = make_venue_mapper(places)
    events = events.drop_duplicates("event_id").copy()
    events["capacity"] = pd.to_numeric(events.event_id.map(capacity), errors="coerce")
    events["start_date"] = pd.to_datetime(events.start_date, errors="coerce")
    events["end_date"] = pd.to_datetime(events.end_date, errors="coerce")
    locations = [locate(place) for place in events.place]
    events["district_code"] = [item[0] for item in locations]
    events["mapping_source"] = [item[1] for item in locations]
    provenance_path = DATA / "event_origin_providers.csv"
    if provenance_path.exists():
        provenance = pd.read_csv(provenance_path)
        providers = provenance.groupby("event_id").provider.agg(lambda x: sorted(set(x)))
        # Resolve individual event IDs, not generic room names across the city.
        for index, row in events.iterrows():
            origins = providers.get(row.event_id, [])
            district, reason = provider_location(row.place, origins, row.district_code)
            if reason:
                events.loc[index, "district_code"] = district
                events.loc[index, "mapping_source"] = reason
    events["duration"] = (events.end_date - events.start_date).dt.days + 1
    events["usable"] = events.district_code.notna() & events.duration.between(1, 366)
    events["usable"] &= ~events.event_name.str.contains(r"테스트|\btest\b", case=False, na=False)
    events.to_csv(DATA / "event_mapping_audit.csv", index=False, encoding="utf-8-sig")
    rows = []
    for row in events[events.usable].itertuples():
        start = max(row.start_date, calendar.min())
        end = min(row.end_date, calendar.max() + pd.offsets.MonthEnd(0))
        if start > end:
            continue
        for month in pd.date_range(start.to_period("M").to_timestamp(), end.to_period("M").to_timestamp(), freq="MS"):
            days = pd.date_range(max(start, month), min(end, month + pd.offsets.MonthEnd(0)))
            meeting = row.event_type in ["회의", "컨퍼런스"]
            exhibition = row.event_type == "전시회"
            performance = not meeting and not exhibition
            cap = row.capacity if pd.notna(row.capacity) else 0.
            rows.append({"month": month, "district_code": row.district_code,
                         "mapped_meetings": int(meeting), "mapped_exhibitions": int(exhibition),
                         "mapped_performances": int(performance), "mapped_event_days": len(days),
                         "mapped_weekend_days": int((days.dayofweek >= 5).sum()),
                         "mapped_large_performances": int(performance and cap > 2000),
                         "mapped_capacity_days_log": cap * len(days) if performance else 0.})
    groups = ["district_code", "month"]
    values = pd.DataFrame(rows).groupby(groups)[EVENTS].sum()
    grid = pd.MultiIndex.from_product([DISTRICTS, calendar], names=groups)
    values = values.reindex(grid, fill_value=0)
    values["mapped_capacity_days_log"] = np.log1p(values.mapped_capacity_days_log)
    values.reset_index().to_csv(DATA / "local_event_months.csv", index=False, encoding="utf-8-sig")
    audit = {"total_events": len(events), "mapped_events": int(events.district_code.notna().sum()),
             "usable_events": int(events.usable.sum()), "unresolved_events": int(events.district_code.isna().sum()),
             "concert_capacity_rows": int(events.capacity.notna().sum()),
             "districts_with_mapped_events": sorted(events.loc[events.usable, "district_code"].unique().tolist()),
             "definition": "Counts of location-resolved catalog entries, not a complete count of all regional events.",
             "timing": "Use completed origin-month event activity only. Target-month realized events are never used.",
             "capacity": "Known venue seats times event days is a size proxy, not actual attendance or performance sessions.",
             "unresolved": "Generic meeting-room labels without a venue are excluded, never guessed."}
    audit["provider_provenance"] = "Individual MICE event IDs matched against institution-filtered public API responses; cache retained."
    audit["venue_sources"] = ["local tourism_places (BEXCO 26350, BPEX 26170)", "https://www.bpex.co.kr/index.nm?menuCd=4"]
    (DATA / "event_mapping_summary.json").write_text(json.dumps(audit, ensure_ascii=False, indent=2))
    return values, audit


def prepare_inputs():
    calendar = pd.date_range("2022-01-01", "2026-08-01", freq="MS")
    return build_event_months(calendar)


def add_features(frame, district, horizon, event_months):
    data = frame.copy()
    local = event_months.loc[district].reindex(data.index)
    for column in EVENTS:
        data[column] = local[column].shift(horizon)
    return data.replace([np.inf, -np.inf], np.nan)
