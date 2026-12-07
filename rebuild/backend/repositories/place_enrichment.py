"""Resolve place facts from exact identities and explicitly named source sections.

No semantic-neighbour copying: a route mentioning a place does not make its
representative address, photograph or website that place's own information.
"""

import html
import re
import unicodedata
from functools import lru_cache

from repositories.course_selection import course_place_names

FIELDS = ("address", "transit", "usage_day", "holiday", "operating_hours", "usage_amount", "homepage", "image", "latitude", "longitude")
_LANGUAGE_SUFFIX = re.compile(r"\s*\((?:한|영|일|중|간|번|한국어|영어|일본어|중국어|[,，\s])+\)\s*$")
_URL = re.compile(r"https?://[^\s<>\"']+|www\.[^\s<>\"']+", re.I)
_LABEL = re.compile(r"(?<![가-힣])(?P<label>운영\s*요일\s*및\s*시간|운영\s*시간|이용\s*시간|운영\s*안내|운영\s*요일|운영일|이용\s*요금|입장료|휴무일|휴관일|홈페이지|웹사이트|교통\s*정보|교통\s*안내|전화번호|전화|문의|주소|위치|주차)(?:\s*[:：]\s*|\s+(?=https?://|www\.))", re.I)
_LABEL_FIELDS = {
    "주소": "address", "위치": "address", "운영요일및시간": "operating_hours", "운영시간": "operating_hours", "이용시간": "operating_hours", "운영안내": "operating_hours", "운영요일": "usage_day", "운영일": "usage_day", "이용요금": "usage_amount", "입장료": "usage_amount", "휴무일": "holiday", "휴관일": "holiday", "홈페이지": "homepage", "웹사이트": "homepage", "교통정보": "transit", "교통안내": "transit",
}


def plain(value) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", str(value or "")))).strip()


def normalize_place_name(value: str) -> str:
    text = unicodedata.normalize("NFKC", plain(value))
    text = _LANGUAGE_SUFFIX.sub("", text)
    return re.sub(r"[^0-9a-z가-힣]", "", text.casefold())


@lru_cache(maxsize=4096)
def name_pattern(name: str):
    normalized = normalize_place_name(name)
    if not normalized:
        return None
    prefix = r"(?<![0-9a-z])" if normalized[0].isascii() else ""
    suffix = r"(?![0-9a-z])" if normalized[-1].isascii() else ""
    return re.compile(prefix + r"[\s·ㆍ‧・]*".join(map(re.escape, normalized)) + suffix, re.I)


def detail_value_present(value):
    return value is not None and str(value).strip().casefold() not in ("", "nan", "none", "null", "정보없음", "정보 없음", "-")


def _urls(value):
    return [match.group(0).rstrip(".,;)）") for match in _URL.finditer(html.unescape(str(value or "")))]


def _address(value):
    value = plain(value)
    road = re.match(r"(부산(?:광역시|시)?\s+\S+(?:구|군)\s+(?:\S+\s+){0,3}?\S*(?:로|길)(?:\s*\d+번길)?\s*\d+(?:-\d+)?(?:\s+\d+층)?)", value)
    if road:
        return road.group(1)
    if len(value) <= 160 and value.startswith("부산") and len(re.findall(r"부산(?:광역시|시)?\s", value)) == 1:
        return value
    return ""


def _field_values(text):
    matches = list(_LABEL.finditer(text))
    result = {}
    for index, match in enumerate(matches):
        field = _LABEL_FIELDS.get(re.sub(r"\s", "", match.group("label")))
        if not field:
            continue
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        value = plain(text[match.end():end])
        if field == "homepage":
            # Only take an explicitly labelled website immediately after its label.
            url = _URL.match(text[match.end():])
            value = _urls(url.group(0))[0] if url else ""
        elif field == "address":
            value = _address(value)
        elif len(value) > (500 if field == "transit" else 240):
            value = ""
        if value:
            result.setdefault(field, value)
    return result


def _scoped_value(value, target, names, field):
    """Read 'place A: value / place B: value' or 'URL (place)' metadata."""
    text = html.unescape(str(value or ""))
    if field == "usage_amount":
        pattern = name_pattern(target)
        annotation = re.fullmatch(r"\s*(무료)\s*\(\s*" + pattern.pattern + r"\s+(.+)\)\s*", text, re.I) if pattern else None
        if annotation:
            return f"{annotation.group(1)} ({annotation.group(2).strip()})"
    markers = []
    url_ranges = [(match.start(), match.end()) for match in _URL.finditer(text)]
    for name in names:
        pattern = name_pattern(name)
        if pattern:
            markers.extend((m.start(), m.end(), normalize_place_name(name)) for m in pattern.finditer(text) if not any(left <= m.start() < right for left, right in url_ranges))
    markers.sort()
    for index, (start, end, normalized) in enumerate(markers):
        if normalized != target:
            continue
        stop = next((position for position, _, other in markers[index + 1:] if other != target), len(text))
        selected = text[end:stop].strip(" :：,;\n")
        if field == "homepage":
            line_start = text.rfind("\n", 0, start) + 1
            line_end = text.find("\n", end) if "\n" in text[end:] else len(text)
            line = text[line_start:line_end]
            line_names = {other for position, _, other in markers if line_start <= position < line_end}
            if len(_urls(line)) == 1 and line_names == {target}:
                return _urls(line)[0]
            continue
        if selected:
            return _address(selected) if field == "address" else plain(selected)
    return ""


class PlaceDetailsIndex:
    def __init__(self, records):
        self.records = []
        self.cache = {}
        for record in records:
            names = course_place_names(record.get("places", ""), record.get("title", ""))
            identities = {normalize_place_name(record.get(field, "")) for field in ("title", "headline", "subtitle")}
            identities.discard("")
            self.records.append((record, names, identities, plain(record.get("description", ""))))

    def find(self, place_names):
        result = {}
        for name in place_names:
            target = normalize_place_name(name)
            if not target:
                continue
            if target not in self.cache:
                self.cache[target] = self._resolve(target)
            if self.cache[target]:
                result[target] = {**self.cache[target], "detail_sources": dict(self.cache[target].get("detail_sources", {}))}
        return result

    def _resolve(self, target):
        candidates = []
        pattern = name_pattern(target)
        for record, names, identities, body in self.records:
            normalized_names = {normalize_place_name(name) for name in names}
            direct = target in identities or (len(names) == 1 and target in normalized_names)
            if direct:
                fields = {field: record.get(field) for field in FIELDS if detail_value_present(record.get(field))}
                # Preserve identities even when they currently have no detail fields.
                candidates.append((100, fields, record, "metadata"))
                # A single-place document can also have labelled facts in its body.
                if len(names) <= 1 and len(re.findall(r"(?:주소|위치)\s*[:：]", body)) <= 1:
                    candidates.append((95, _field_values(body), record, "body"))
            elif target in normalized_names:
                fields = {field: _scoped_value(record.get(field), target, names, field) for field in FIELDS if field not in ("image", "latitude", "longitude")}
                candidates.append((85, {key: value for key, value in fields.items() if value}, record, "named_metadata"))

            # A fact block must explicitly bind the requested name to an address.
            # Mere mentions and similar article titles are not enough.
            if pattern:
                for match in pattern.finditer(body):
                    address_label = re.match(r"\s*(?:주소|위치)\s*[:：]", body[match.end():])
                    if not address_label:
                        continue
                    start = match.end()
                    next_address = re.search(r"(?:주소|위치)\s*[:：]", body[start + address_label.end():])
                    end = start + address_label.end() + next_address.start() if next_address else len(body)
                    candidates.append((95, _field_values(body[start:end]), record, "named_body"))

        candidates.sort(key=lambda item: (item[0], len(item[1])), reverse=True)
        if not candidates:
            return None
        resolved = {"id": candidates[0][2].get("id", ""), "detail_sources": {}}
        for _, fields, record, scope in candidates:
            for field, value in fields.items():
                if field in ("latitude", "longitude"):
                    continue
                if not detail_value_present(resolved.get(field)) and detail_value_present(value):
                    resolved[field] = value
                    resolved["detail_sources"][field] = {"id": record.get("id", ""), "title": record.get("title", ""), "scope": scope}
        for _, fields, record, scope in candidates:
            if all(detail_value_present(fields.get(field)) for field in ("latitude", "longitude")):
                for field in ("latitude", "longitude"):
                    resolved[field] = fields[field]
                    resolved["detail_sources"][field] = {"id": record.get("id", ""), "title": record.get("title", ""), "scope": scope}
                break
        return resolved
