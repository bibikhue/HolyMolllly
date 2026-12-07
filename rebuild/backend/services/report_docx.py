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
        _paragraph(body, "이 후보는 방문·소비 순위 조합을 바탕으로 한 추가 검토 신호입니다. 인프라 부족을 직접 증명하지 않습니다.", size=16, color="647987")
    elif report.get("purpose") == "dispersion":
        _paragraph(body, "방문·소비 집중 지역", bold=True, size=24, color="286D8A", after=50)
        concentration = candidates.get("high_concentration_districts", [])
        _paragraph(body, " · ".join(_district_name(item) for item in concentration) if concentration else "해당 기준 집중 지역 없음", size=18)
        _paragraph(body, "집중 지역별 인접 후보", bold=True, size=22, color="286D8A", after=50)
        candidate_rows = []
        for item in candidates.get("candidates", []):
            source, district = item["source"], item["district"]
            candidate_rows.append([_district_name(source), _district_name(district), _visitors(district.get("visitors")), _spending(district.get("spending")), f"{item.get('visitor_rank', '-') }위 / {item.get('spending_rank', '-') }위"])
        _table(body, ["집중 지역", "인접 후보", "방문객", "총 소비", "방문 / 소비 순위"], candidate_rows or [["-", "해당 기준 후보 없음", "-", "-", "-"]])
        _paragraph(body, "인접 후보는 해당 집중 지역보다 방문객과 소비액이 모두 낮은 인접 구·군 중 순위 합산값이 가장 높은 한 곳입니다. 인접성만으로 분산 가능성이나 수용 여건을 판단할 수 없습니다.", size=16, color="647987")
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
