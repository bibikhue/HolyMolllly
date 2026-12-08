from io import BytesIO
import re
from xml.etree import ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile


W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
REL = "http://schemas.openxmlformats.org/package/2006/relationships"
CT = "http://schemas.openxmlformats.org/package/2006/content-types"
XML = "http://www.w3.org/XML/1998/namespace"
ET.register_namespace("w", W)
ET.register_namespace("r", "http://schemas.openxmlformats.org/officeDocument/2006/relationships")


def _tag(name):
    return f"{{{W}}}{name}"


def _paragraph(parent, text="", *, bold=False, size=20, color="263B4A", after=100):
    paragraph = ET.SubElement(parent, _tag("p"))
    p_pr = ET.SubElement(paragraph, _tag("pPr"))
    spacing = ET.SubElement(p_pr, _tag("spacing"))
    spacing.set(_tag("after"), str(after))
    if text:
        run = ET.SubElement(paragraph, _tag("r"))
        r_pr = ET.SubElement(run, _tag("rPr"))
        fonts = ET.SubElement(r_pr, _tag("rFonts"))
        fonts.set(_tag("ascii"), "Arial")
        fonts.set(_tag("hAnsi"), "Arial")
        fonts.set(_tag("eastAsia"), "Malgun Gothic")
        if bold:
            ET.SubElement(r_pr, _tag("b"))
        font_size = ET.SubElement(r_pr, _tag("sz"))
        font_size.set(_tag("val"), str(size))
        font_color = ET.SubElement(r_pr, _tag("color"))
        font_color.set(_tag("val"), color)
        node = ET.SubElement(run, _tag("t"))
        node.set(f"{{{XML}}}space", "preserve")
        node.text = str(text)
    return paragraph


def _cell_text(cell, text, *, bold=False, header=False):
    if header:
        properties = ET.SubElement(cell, _tag("tcPr"))
        shade = ET.SubElement(properties, _tag("shd"))
        shade.set(_tag("fill"), "286D8A")
    return _paragraph(cell, text, bold=bold, size=17 if header else 16, color="FFFFFF" if header else "263B4A", after=0)


def _table(parent, headers, rows):
    table = ET.SubElement(parent, _tag("tbl"))
    properties = ET.SubElement(table, _tag("tblPr"))
    borders = ET.SubElement(properties, _tag("tblBorders"))
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        border = ET.SubElement(borders, _tag(edge))
        border.set(_tag("val"), "single")
        border.set(_tag("sz"), "4")
        border.set(_tag("space"), "0")
        border.set(_tag("color"), "D7E1E7")
    for row_index, values in enumerate([headers, *rows]):
        row = ET.SubElement(table, _tag("tr"))
        for value in values:
            cell = ET.SubElement(row, _tag("tc"))
            _cell_text(cell, value, bold=row_index == 0, header=row_index == 0)
    _paragraph(parent, "", size=8, after=60)
    return table


def _number(value):
    if value is None:
        return "자료 없음"
    return f"{round(value):,}"


def _visitors(value):
    return "자료 없음" if value is None else f"{_number(value)}명"


def _spending(value):
    return "자료 없음" if value is None else f"{value / 100000:,.1f}억원"


def _change(value, formatter):
    if not value or value.get("amount") is None:
        return "자료 없음"
    amount = value["amount"]
    sign = "+" if amount > 0 else "−" if amount < 0 else ""
    percent = value.get("percent")
    rate = f" ({percent:+.1f}%)" if percent is not None else ""
    return f"{sign}{formatter(abs(amount))}{rate}"


def _district_name(item):
    return item.get("name", "구·군")


def _bar(value, maximum, width=12):
    if value is None or maximum <= 0:
        return "자료 없음"
    filled = max(0, min(width, round(float(value) / maximum * width)))
    return "■" * filled + "□" * (width - filled)


def build_report_docx(report):
    period_type = report.get("period_type", "monthly") if isinstance(report, dict) else "monthly"
    if (not isinstance(report, dict)
            or not isinstance(report.get("month"), str)
            or not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", report["month"])
            or period_type not in ("monthly", "annual")
            or report.get("purpose") not in ("basic", "infrastructure", "dispersion")
            or not isinstance(report.get("districts"), list)
            or not isinstance(report.get("candidates"), dict)):
        raise ValueError(400, "DOCX로 저장할 리포트 데이터가 올바르지 않습니다.")

    document = ET.Element(_tag("document"))
    body = ET.SubElement(document, _tag("body"))
    _paragraph(body, "부산 관광 분석 리포트", bold=True, size=34, color="173C53", after=80)
    period_label = report.get("period_label") or report["month"]
    comparison_label = report.get("previous_period_label") if period_type == "annual" else f"{report.get('previous_month', '')}, {report.get('year_ago_month', '')}"
    _paragraph(body, f"{report.get('purpose_label', '')}  |  선택 기간 {period_label}  |  비교 기간 {comparison_label or '자료 없음'}", color="597286", size=19)

    _paragraph(body, "분석 기준", bold=True, size=24, color="286D8A", after=50)
    _paragraph(body, report.get("rank_rule", ""), size=18)

    _paragraph(body, "분석 요약", bold=True, size=24, color="286D8A", after=50)
    analysis = report.get("analysis") or {}
    if analysis:
        _paragraph(body, analysis.get("summary", ""), size=19)
        for finding in analysis.get("findings", []):
            _paragraph(body, f"• {finding}", size=18)
        if analysis.get("policy_reference"):
            _paragraph(body, analysis["policy_reference"], size=18, color="597286")
    else:
        _paragraph(body, report.get("analysis_error") or "AI 해석을 사용할 수 없어 수치 비교를 중심으로 작성했습니다.", size=18)

    candidates = report["candidates"]
    if report.get("purpose") == "infrastructure":
        _paragraph(body, "확충 우선 검토 후보", bold=True, size=24, color="286D8A", after=50)
        candidate_rows = []
        for item in candidates.get("candidates", []):
            district = item["district"]
            candidate_rows.append([_district_name(district), _visitors(district.get("visitors")), f"{item.get('visitor_rank', '-') }위", _spending(district.get("spending")), f"{item.get('spending_rank', '-') }위"])
        _table(body, ["구·군", "방문객", "방문 순위", "총 소비", "소비 순위"], candidate_rows or [["해당 기준 후보 없음", "-", "-", "-", "-"]])
        district_industry_rows = []
        peer_comparison_rows = []
        asset_comparison_rows = []
        all_districts = report.get("districts", [])
        for item in candidates.get("candidates", []):
            district = item["district"]
            peers = [row for row in all_districts if row.get("sgg_cd") != district.get("sgg_cd")
                     and row.get("visitors") is not None and row.get("spending") is not None]
            peer = min(peers, key=lambda row: abs(float(row["visitors"]) - float(district.get("visitors") or 0)), default=None)
            if peer:
                peer_comparison_rows.append([
                    _district_name(district), _district_name(peer),
                    _visitors(district.get("visitors")), _visitors(peer.get("visitors")),
                    _visitors(abs(float(district.get("visitors") or 0) - float(peer["visitors"]))),
                    _spending(district.get("spending")), _spending(peer.get("spending")),
                    _spending(abs(float(district.get("spending") or 0) - float(peer["spending"]))),
                ])
            for compared in (district, peer):
                if not compared:
                    continue
                district_industry_rows.extend([
                    [_district_name(compared), industry["industry"], _spending(industry["spending"])]
                    for industry in (compared.get("industry_spending") or [])[:8]
                ])
                access = compared.get("transit_access") or {}
                asset_comparison_rows.append([
                    _district_name(compared), str(compared.get("tourist_attraction_count") or 0),
                    str(access.get("nearby_bus_stop_count") if access.get("nearby_bus_stop_count") is not None else "자료 없음"),
                    str(access.get("nearby_subway_station_count") if access.get("nearby_subway_station_count") is not None else "자료 없음"),
                ])
        if peer_comparison_rows:
            _paragraph(body, "방문객 규모 유사 구·군과 소비 비교", bold=True, size=22, color="286D8A", after=40)
            _table(body, ["후보", "비교 구·군", "후보 방문객", "비교 방문객", "방문객 차이", "후보 소비", "비교 소비", "소비 차이"], peer_comparison_rows)
        if asset_comparison_rows:
            _paragraph(body, "관광지·교통 편의시설 비교", bold=True, size=22, color="286D8A", after=40)
            _table(body, ["구·군", "명소 수", "명소 500m 이내 버스 정류장", "명소 1km 이내 도시철도역"], asset_comparison_rows)
        if district_industry_rows:
            _paragraph(body, "후보 구·군 업종별 소비액", bold=True, size=22, color="286D8A", after=40)
            _table(body, ["구·군", "업종", "소비액"], district_industry_rows)
        industry_rows = []
        for item in candidates.get("candidates", []):
            comparison = item.get("industry_comparison") or {}
            for industry in comparison.get("lower_share_industries", []):
                industry_rows.append({"district": item["district"], **industry})
        if industry_rows:
            _paragraph(body, "다른 구·군보다 소비 비중이 낮은 업종", bold=True, size=22, color="286D8A", after=40)
            leading = min(industry_rows, key=lambda row: row["gap_percentage_points"])
            _paragraph(body, f"{report.get('period_label') or report['month']} 소비에서 차이가 가장 큰 업종은 {_district_name(leading['district'])} {leading['industry']}입니다. 후보 내 비중 {leading['district_share_pct']:.1f}%, 나머지 구·군 중앙값 {leading['peer_median_share_pct']:.1f}%로 {leading['gap_percentage_points']:.1f}%p 낮습니다. 이는 소비 구성 차이이며 시설 부족이나 업종 수요를 직접 입증하지 않습니다.", size=18)
            maximum_share = max(max(row["district_share_pct"], row["peer_median_share_pct"]) for row in industry_rows)
            _table(body, ["후보 구·군", "업종", "후보 내 소비 비중", "나머지 구·군 중앙값", "차이", "후보 비중", "타 구·군 중앙값"], [[
                _district_name(row["district"]), row["industry"], f"{row['district_share_pct']:.1f}%",
                f"{row['peer_median_share_pct']:.1f}%", f"{row['gap_percentage_points']:.1f}%p",
                _bar(row["district_share_pct"], maximum_share), _bar(row["peer_median_share_pct"], maximum_share),
            ] for row in industry_rows])
        _paragraph(body, "이 후보는 방문·소비 순위 조합을 바탕으로 한 추가 검토 신호입니다. 인프라 부족을 직접 증명하지 않습니다.", size=16, color="647987")
    elif report.get("purpose") == "dispersion":
        _paragraph(body, "방문·소비 집중 지역", bold=True, size=24, color="286D8A", after=50)
        concentration = candidates.get("high_concentration_districts", [])
        _paragraph(body, " · ".join(_district_name(item) for item in concentration) if concentration else "해당 기준 집중 지역 없음", size=18)
        _paragraph(body, "집중 지역에서 인근 지역으로 분산", bold=True, size=22, color="286D8A", after=50)
        candidate_rows = []
        for item in candidates.get("candidates", []):
            source, district = item["source"], item["district"]
            candidate_rows.append([_district_name(source), _district_name(district), _visitors(district.get("visitors")), _spending(district.get("spending")), f"{item.get('visitor_rank', '-') }위 / {item.get('spending_rank', '-') }위"])
        _table(body, ["집중 지역", "인접 후보", "방문객", "총 소비", "방문 / 소비 순위"], candidate_rows or [["-", "해당 기준 후보 없음", "-", "-", "-"]])
        _paragraph(body, "인접 후보는 집중 지역보다 방문객과 소비액이 모두 낮은 인접 구·군 중 관광명소와 주변 교통 접근이 확인된 곳을 대상으로 합니다. 교통수단별 명소 접근 비율의 최댓값, 명소 수, 방문·소비 순위 합산값 순으로 우선합니다. 접근성은 명소 주변 직선거리 기준으로, 출발지부터의 실제 이동시간·환승·배차·명소 운영 여부를 검증한 것은 아닙니다.", size=16, color="647987")
        _paragraph(body, "관광자원이 풍부한 원거리로 분산", bold=True, size=22, color="286D8A", after=50)
        distant_rows = []
        for item in candidates.get("distant_candidates", []):
            source, district = item["source"], item["district"]
            distant_rows.append([_district_name(source), _district_name(district), f"{district.get('tourist_attraction_count', '-')}곳", f"{item.get('attraction_rank', '-')}위", _visitors(district.get("visitors")), _spending(district.get("spending"))])
        _table(body, ["출발 집중 지역", "원거리 후보", "부산명소", "명소 수 순위", "방문객", "총 소비"], distant_rows or [["-", "해당 기준 후보 없음", "-", "-", "-", "-"]])
        access_rows = []
        seen_destinations = set()
        for item in candidates.get("candidates", []) + candidates.get("distant_candidates", []):
            district = item["district"]
            if district["sgg_cd"] in seen_destinations:
                continue
            seen_destinations.add(district["sgg_cd"])
            access = district.get("transit_access") or {}
            total = access.get("attraction_count", 0)
            def access_label(field):
                count = access.get(field)
                return f"{count}/{total}곳 ({count / total * 100:.1f}%)" if count is not None and total else "자료 없음"
            access_rows.append([_district_name(district), str(district.get("tourist_attraction_count", "-")), access_label("bus_stop_within_500m"), access_label("subway_station_within_1km")])
        _paragraph(body, "목적지 관광자원·교통 접근 근거", bold=True, size=22, color="286D8A", after=50)
        _table(body, ["목적지", "부산명소 수", "버스정류장 500m 이내", "도시철도역 1km 이내"], access_rows or [["후보 없음", "-", "-", "-"]])
        _paragraph(body, candidates.get("rank_rule", ""), size=16, color="647987")
    else:
        visitor_rows = [item for item in report["districts"] if item.get("visitors") is not None]
        spending_rows = [item for item in report["districts"] if item.get("spending") is not None]
        total_visitors = sum(item["visitors"] for item in visitor_rows) if visitor_rows else None
        total_spending = sum(item["spending"] for item in spending_rows) if spending_rows else None
        leading_visitor = max(visitor_rows, key=lambda item: item["visitors"], default=None)
        leading_spending = max(spending_rows, key=lambda item: item["spending"], default=None)
        _paragraph(body, "전체 방문·소비 요약", bold=True, size=24, color="286D8A", after=50)
        _table(body, ["부산 전체 방문객", "부산 전체 소비", "방문객 최다 구·군", "소비액 최다 구·군"], [[
            _visitors(total_visitors), _spending(total_spending),
            f"{_district_name(leading_visitor)} ({_visitors(leading_visitor.get('visitors'))})" if leading_visitor else "자료 없음",
            f"{_district_name(leading_spending)} ({_spending(leading_spending.get('spending'))})" if leading_spending else "자료 없음",
        ]])

    if report.get("purpose") == "basic":
        divergent_rows = [row for row in report["districts"]
                          if (row.get("visitor_change") or {}).get("percent") is not None
                          and (row.get("spending_change") or {}).get("percent") is not None
                          and ((row["visitor_change"]["percent"] > 0 > row["spending_change"]["percent"])
                               or (row["spending_change"]["percent"] > 0 > row["visitor_change"]["percent"]))]
        if divergent_rows:
            comparison_label = "전년 동기" if period_type == "annual" else "전년 동월"
            _paragraph(body, "특이사항", bold=True, size=22, color="286D8A", after=35)
            _paragraph(body, "방문객과 소비 변화 방향이 엇갈린 구·군은 " + ", ".join(
                f"{_district_name(row)}(방문 {_change(row.get('visitor_change'), _visitors)}, 소비 {_change(row.get('spending_change'), _spending)})"
                for row in divergent_rows
            ) + "입니다.", size=19)
            industry_rows = []
            industry_findings = []
            for district in divergent_rows:
                declines = sorted((item for item in (district.get("industry_spending_changes") or []) if item.get("amount", 0) < 0), key=lambda item: item["amount"])[:5]
                for item in declines:
                    industry_rows.append({"district": district, "industry": item})
                total_change = district.get("spending_change") if period_type == "annual" else district.get("spending_year_change")
                if declines:
                    leading = declines[0]
                    total_text = f"총 소비 {comparison_label} {_change(total_change, _spending)}; " if total_change and total_change.get("amount") is not None else ""
                    finding = f"{_district_name(district)}의 {total_text}업종별 감소액은 {leading['industry']}가 −{_spending(abs(leading['amount']))}로 가장 컸습니다"
                    if len(declines) > 1:
                        finding += f". 다음은 {declines[1]['industry']} −{_spending(abs(declines[1]['amount']))}입니다"
                    industry_findings.append(finding)
            if industry_rows:
                _paragraph(body, " ".join(industry_findings) + ". 감소 업종은 소비 하락이 나타난 지점을 보여주며, 원인을 확정하지 않으므로 영업일·행사·결제 구성을 추가로 확인해야 합니다.", size=19)
                _paragraph(body, f"{comparison_label} 소비 감소 업종", bold=True, size=22, color="286D8A", after=40)
                max_decline = max(abs(row["industry"]["amount"]) for row in industry_rows)
                _table(body, ["구·군", "업종", "소비 감소액", "감소 규모", "변화율"], [[
                    _district_name(row["district"]), row["industry"]["industry"],
                    f"−{_spending(abs(row['industry']['amount']))}", _bar(abs(row["industry"]["amount"]), max_decline),
                    f"{row['industry']['percent']:+.1f}%" if row["industry"].get("percent") is not None else "비교 자료 없음",
                ] for row in industry_rows])
                _paragraph(body, "방문·소비 변화가 엇갈린 구·군에서 감소액 상위 5개 업종을 표시합니다. 업종별 감소는 원인을 확정하지 않으며, 영업·행사 여건과 결제 구성을 추가로 살펴볼 단서입니다.", size=16, color="647987")
            transit_rows = []
            for district in divergent_rows:
                access = district.get("transit_access") or {}
                count = access.get("attraction_count")
                if not count:
                    continue
                bus_count, bus_share = access.get("bus_stop_within_500m"), access.get("bus_stop_share")
                subway_count, subway_share = access.get("subway_station_within_1km"), access.get("subway_station_share")
                transit_rows.append([
                    _district_name(district), f"{count}곳" if count is not None else "자료 없음",
                    f"{bus_count}/{count}곳 ({bus_share:.1f}%)" if count and bus_share is not None else "자료 없음",
                    _bar(bus_share, 100) if bus_share is not None else "자료 없음",
                    f"{subway_count}/{count}곳 ({subway_share:.1f}%)" if count and subway_share is not None else "자료 없음",
                    _bar(subway_share, 100) if subway_share is not None else "자료 없음",
                ])
            if transit_rows:
                _paragraph(body, "방문·소비 변화가 엇갈린 지역의 교통 접근", bold=True, size=22, color="286D8A", after=40)
                _table(body, ["구·군", "부산명소", "버스 정류장 500m 이내", "버스 근접 비율", "도시철도역 1km 이내", "역 근접 비율"], transit_rows)
                _paragraph(body, "명소와 정류장·역 사이 직선거리로 계산한 근접도입니다. 실제 보행 경로, 운행 노선·배차 간격, 환승 여건은 별도 확인이 필요합니다.", size=16, color="647987")
    else:
        _paragraph(body, "구·군별 선택 기간 변화", bold=True, size=24, color="286D8A", after=50)
        trend_rows = []
        for district in report["districts"]:
            values = [_district_name(district), _visitors(district.get("visitors")), _change(district.get("visitor_change"), _visitors), _spending(district.get("spending")), _change(district.get("spending_change"), _spending)]
            if period_type == "monthly":
                values[3:3] = [_change(district.get("visitor_year_change"), _visitors)]
                values.extend([_change(district.get("spending_year_change"), _spending)])
            trend_rows.append(values)
        if period_type == "annual":
            _table(body, ["구·군", f"방문객\n{period_label}", "전년 동기 대비 방문", f"총 소비\n{period_label}", "전년 동기 대비 소비"], trend_rows)
        else:
            _table(body, ["구·군", f"방문객\n{report['month']}", "방문 전월 대비", "방문 전년 동월 대비", f"총 소비\n{report['month']}", "소비 전월 대비", "소비 전년 동월 대비"], trend_rows)
    _paragraph(body, report.get("data_note", ""), size=15, color="647987")

    section = ET.SubElement(body, _tag("sectPr"))
    page_size = ET.SubElement(section, _tag("pgSz"))
    page_size.set(_tag("w"), "15840")
    page_size.set(_tag("h"), "12240")
    page_size.set(_tag("orient"), "landscape")
    margins = ET.SubElement(section, _tag("pgMar"))
    for key, value in (("top", "720"), ("right", "720"), ("bottom", "720"), ("left", "720"), ("header", "360"), ("footer", "360"), ("gutter", "0")):
        margins.set(_tag(key), value)

    types = ET.Element(f"{{{CT}}}Types")
    default = ET.SubElement(types, f"{{{CT}}}Default")
    default.set("Extension", "rels")
    default.set("ContentType", "application/vnd.openxmlformats-package.relationships+xml")
    default_xml = ET.SubElement(types, f"{{{CT}}}Default")
    default_xml.set("Extension", "xml")
    default_xml.set("ContentType", "application/xml")
    override = ET.SubElement(types, f"{{{CT}}}Override")
    override.set("PartName", "/word/document.xml")
    override.set("ContentType", "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml")

    relationships = ET.Element(f"{{{REL}}}Relationships")
    relationship = ET.SubElement(relationships, f"{{{REL}}}Relationship")
    relationship.set("Id", "rId1")
    relationship.set("Type", "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument")
    relationship.set("Target", "word/document.xml")

    stream = BytesIO()
    with ZipFile(stream, "w", ZIP_DEFLATED) as archive:
        archive.writestr("[Content_Types].xml", ET.tostring(types, encoding="utf-8", xml_declaration=True))
        archive.writestr("_rels/.rels", ET.tostring(relationships, encoding="utf-8", xml_declaration=True))
        archive.writestr("word/document.xml", ET.tostring(document, encoding="utf-8", xml_declaration=True))
    return {"content": stream.getvalue(), "filename": f"busan-tourism-report-{report['month']}.docx"}
