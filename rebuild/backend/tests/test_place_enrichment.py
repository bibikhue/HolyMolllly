import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from repositories.place_enrichment import PlaceDetailsIndex, normalize_place_name


def record(identifier, **fields):
    return {"id": identifier, "title": "", "headline": "", "subtitle": "", "places": "", "description": "", **fields}


class PlaceEnrichmentTests(unittest.TestCase):
    def test_merges_missing_fields_from_same_place_documents(self):
        index = PlaceDetailsIndex([record("a", title="미술관 (한,영,중간,중번,일)", address="부산광역시 해운대구 APEC로 58"), record("b", title="미술관", homepage="https://museum.example", operating_hours="10:00~18:00")])
        result = index.find(["미술관"])[normalize_place_name("미술관")]
        self.assertEqual(result["address"], "부산광역시 해운대구 APEC로 58")
        self.assertEqual(result["homepage"], "https://museum.example")
        self.assertEqual(result["detail_sources"]["homepage"]["id"], "b")

    def test_route_representative_information_is_not_copied_to_its_places(self):
        index = PlaceDetailsIndex([record("route", title="도심 여행", places="A, B", address="대표 주소", homepage="https://route.example", image="route.jpg", latitude=35.1, longitude=129.1)])
        for result in index.find(["A", "B"]).values():
            for field in ["address", "homepage", "image", "latitude", "longitude"]:
                self.assertNotIn(field, result)

    def test_extracts_each_place_from_named_body_sections_without_crossing(self):
        body = "A 주소 : 부산광역시 해운대구 동백로 116 운영 시간 : 09:00~18:00 휴무일 : 월요일 홈페이지 https://a.example/ 전화 : 051-111-1111 A 소개입니다. B 주소 : 부산 수영구 구락로123번길 20 전화 : 051-222-2222 홈페이지 https://b.example/ B 소개입니다."
        found = PlaceDetailsIndex([record("route", places="A,B", description=body)]).find(["A", "B"])
        self.assertEqual(found["a"]["homepage"], "https://a.example/")
        self.assertEqual(found["b"]["homepage"], "https://b.example/")
        self.assertNotIn("operating_hours", found["b"])
        self.assertEqual(found["a"]["address"], "부산광역시 해운대구 동백로 116")
        self.assertEqual(found["b"]["address"], "부산 수영구 구락로123번길 20")

    def test_unlabelled_mentions_and_media_links_are_not_place_facts(self):
        found = PlaceDetailsIndex([record("story", title="여행 이야기", places="A,B", description="A에서 놀다가 B로 갔다. 영상 https://youtube.com/watch?v=123. 다음은 A와 다른 곳 주소 : 부산 수영구 구락로123번길 20 홈페이지 : https://other.example/")]).find(["A"])
        self.assertFalse(found.get("a", {}).get("homepage"))
        self.assertFalse(found.get("a", {}).get("address"))

    def test_named_metadata_and_annotated_urls_stay_with_their_place(self):
        index = PlaceDetailsIndex([record("r", places="A,B", address="A 부산 해운대구 동백로 116 B 부산 수영구 구락로123번길 20", homepage="https://a.example/ (A)\nhttps://b.example/ (B)")])
        found = index.find(["A", "B"])
        self.assertEqual(found["a"]["homepage"], "https://a.example/")
        self.assertEqual(found["b"]["homepage"], "https://b.example/")
        self.assertEqual(found["a"]["address"], "부산 해운대구 동백로 116")

    def test_different_years_and_similar_place_names_are_not_merged(self):
        index = PlaceDetailsIndex([record("old", title="2025 불꽃축제", homepage="https://2025.example"), record("branch", title="미술관 분관", address="분관 주소")])
        self.assertEqual(index.find(["2026 불꽃축제", "미술관"]), {})

    def test_empty_placeholders_do_not_prevent_valid_fallback(self):
        found = PlaceDetailsIndex([record("a", title="A", homepage="-"), record("b", title="A", homepage="https://a.example")]).find(["A"])
        self.assertEqual(found["a"]["homepage"], "https://a.example")

    def test_coordinates_are_not_mixed_from_different_incomplete_documents(self):
        found = PlaceDetailsIndex([record("a", title="A", latitude=35.1), record("b", title="A", longitude=129.1)]).find(["A"])["a"]
        self.assertNotIn("latitude", found)
        self.assertNotIn("longitude", found)

    def test_unannotated_url_containing_place_name_is_not_a_named_homepage(self):
        found = PlaceDetailsIndex([record("r", places="F1963,신기숲", homepage="https://f1963.example/")]).find(["F1963"])
        self.assertFalse(found.get("f1963", {}).get("homepage"))

    def test_only_the_named_venue_is_used_when_other_venues_follow(self):
        found = PlaceDetailsIndex([record("r", places="미술관,다른곳", description="미술관 주소 : 부산 해운대구 APEC로 58 전화 : 051-111-1111 설명입니다. 다른곳 주소 : 부산 수영구 구락로123번길 20 홈페이지 : https://other.example/")]).find(["미술관"])
        self.assertEqual(found["미술관"]["address"], "부산 해운대구 APEC로 58")
        self.assertFalse(found["미술관"].get("homepage"))

    def test_named_fee_exception_retains_the_free_admission_qualifier(self):
        found = PlaceDetailsIndex([record("r", places="부산현대미술관,감천문화마을", usage_amount="무료(부산현대미술관 일부 전시 유료 / 주차요금 별도)")]).find(["부산현대미술관"])
        self.assertEqual(found["부산현대미술관"]["usage_amount"], "무료 (일부 전시 유료 / 주차요금 별도)")


if __name__ == "__main__":
    unittest.main()
