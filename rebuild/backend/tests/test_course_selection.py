import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from repositories.course_selection import course_place_names, select_course_types


def course(identifier, multiple=False):
    return {"id": identifier, "title": f"코스 {identifier}", "places": "부산역 → 해운대" if multiple else "광안리"}


class CourseSelectionTests(unittest.TestCase):
    def test_ten_single_and_five_multi_even_when_single_results_rank_first(self):
        candidates = [course(i) for i in range(30)] + [course(i, True) for i in range(30, 40)]
        result = select_course_types(candidates, 10, 5)
        self.assertEqual([c["id"] for c in result], list(range(10)) + list(range(30, 35)))

    def test_multi_results_do_not_consume_single_quota(self):
        candidates = [course(i, True) for i in range(20)] + [course(i) for i in range(20, 40)]
        result = select_course_types(candidates, 10, 5)
        self.assertEqual([c["id"] for c in result], list(range(5)) + list(range(20, 30)))

    def test_fewer_matches_return_actual_counts_without_duplicates(self):
        candidates = [course(1), course(2, True)]
        self.assertEqual(select_course_types(candidates, 10, 5), candidates)
        self.assertEqual(select_course_types([], 10, 5), [])

    def test_interleaved_results_keep_search_rank(self):
        candidates = [course(i, i % 2 == 0) for i in range(20)]
        result = select_course_types(candidates, 3, 2)
        self.assertEqual([c["id"] for c in result], [0, 1, 2, 3, 5])

    def test_name_parsing_matches_display_for_all_separators(self):
        for separator in [",", "，", "、", "→", ">", "+", "/", "|", "\n"]:
            self.assertEqual(course_place_names(f" 부산역 {separator} 해운대 "), ["부산역", "해운대"])
        self.assertEqual(course_place_names(" , ", "도시철도투어"), ["도시철도투어"])
        self.assertEqual(course_place_names(""), ["장소"])


if __name__ == "__main__":
    unittest.main()
