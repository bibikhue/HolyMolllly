"""Course classification and per-type quotas shared by search and display enrichment."""

import re


def course_place_names(places: str, title: str = "장소") -> list[str]:
    names = [name.strip() for name in re.split(r"[,，、→>+/|\n]+", places or "") if name.strip()]
    return names or [title]


def select_course_types(courses: list[dict], single_limit: int, multi_limit: int) -> list[dict]:
    selected = []
    singles = multiples = 0
    for course in courses:
        count = len(course_place_names(course.get("places", ""), course.get("title", "장소")))
        if count == 1 and singles < single_limit:
            selected.append(course)
            singles += 1
        elif count >= 2 and multiples < multi_limit:
            selected.append(course)
            multiples += 1
        if singles >= single_limit and multiples >= multi_limit:
            break
    return selected
