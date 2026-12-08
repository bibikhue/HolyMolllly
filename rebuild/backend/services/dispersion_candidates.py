"""Select resource-led destinations separately from nearby spillover candidates."""


def resource_destinations(districts, sources, adjacency, rank_limit=8):
    source_codes = {source["sgg_cd"] for source in sources}
    resource_ranks = {
        district["sgg_cd"]: index + 1
        for index, district in enumerate(sorted(
            (row for row in districts if (row.get("tourist_attraction_count") or 0) > 0),
            key=lambda row: (-row["tourist_attraction_count"], row["sgg_cd"]),
        ))
    }
    candidates = []
    for source in sources:
        neighbors = set(adjacency.get(source["sgg_cd"], []))
        eligible = [
            district for district in districts
            if district["sgg_cd"] not in source_codes
            and district["sgg_cd"] not in neighbors
            and resource_ranks.get(district["sgg_cd"], rank_limit + 1) <= rank_limit
            and district.get("visitors") is not None
            and district.get("spending") is not None
            and destination_access(district) is not None
        ]
        if not eligible:
            continue
        destination = min(eligible, key=lambda row: (
            -row["tourist_attraction_count"], -destination_access(row), row["visitors"], row["spending"], row["sgg_cd"],
        ))
        candidates.append({
            "source": source, "district": destination,
            "attraction_rank": resource_ranks[destination["sgg_cd"]],
        })
    return candidates


def destination_access(district):
    """Best documented mode's coverage; missing data never becomes good access."""
    if (district.get("tourist_attraction_count") or 0) <= 0:
        return None
    access = district.get("transit_access") or {}
    total = access.get("attraction_count") or 0
    if total <= 0:
        return None
    counts = [access.get("bus_stop_within_500m"), access.get("subway_station_within_1km")]
    known = [count for count in counts if count is not None]
    if not known or max(known) <= 0:
        return None
    return max(known) / total


def nearby_destination(candidates):
    eligible = [item for item in candidates if destination_access(item["district"]) is not None]
    if not eligible:
        return None
    return min(eligible, key=lambda item: (
        -destination_access(item["district"]),
        -item["district"]["tourist_attraction_count"],
        -(item["visitor_rank"] + item["spending_rank"]),
        item["district"]["sgg_cd"],
    ))
