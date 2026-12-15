"""One-time local classification of existing inquiries; never runs on server startup."""

import argparse
import os
from collections import Counter
from pathlib import Path

from sqlalchemy import select

from backend.inquiry.router import TAG_LABELS, database_engine, get_post_tags, inquiries, replace_tags


SPECIFIED_TAGS = {
    "친구에게 행사 정보를 보내고 싶어요": ["service"],
    "할랄 음식이나 채식 식당 정보도 있나요?": ["service", "map"],
    "짐 보관소와 관광안내소 위치가 궁금해요": ["service", "map"],
    "야간에 참여할 수 있는 행사를 찾고 싶어요": ["service"],
    "덜 붐비는 시기에 부산을 방문하고 싶어요": ["info"],
}


def classify_inquiry(title, content):
    if title.strip() in SPECIFIED_TAGS:
        return list(SPECIFIED_TAGS[title.strip()])
    text = (title + " " + content).casefold()
    selected = set()
    map_terms = ("지도", "편의시설", "짐 보관", "보관소", "관광안내소", "길찾기", "대중교통", "교통편", "지하철", "접근성", "공항 접근", "휠체어", "할랄", "채식", "추천 코스", "추천 경로", "관광 코스", "이동 거리")
    service_terms = ("기능", "추가", "개선", "공유", "링크를 복사", "저장", "내려받", "다운로드", "업로드", "연동", "검색", "필터", "알림", "번역", "영어 화면", "언어로 전환", "시간대", "무료 행사", "가족 참여", "실내 행사", "예약", "로그인", "회원가입", "계정을", "화면이", "오류", "초기화", "인쇄")
    info_terms = ("지표", "집계", "계산", "출처", "기준", "통계", "실제 자료", "예시", "수치", "소비액", "방문객 수", "1인당", "전년", "증가율", "계절", "예측", "전망", "흐름", "해석", "비수기", "성수기")
    if any(term in text for term in map_terms):
        selected.update(("map", "service"))
    if any(term in text for term in service_terms):
        selected.add("service")
    if any(term in text for term in info_terms):
        selected.add("info")
    if not selected:
        selected.add("info")
    return [tag for tag in TAG_LABELS if tag in selected]


def classify_existing(connection):
    posts = connection.execute(select(inquiries.c.id, inquiries.c.title, inquiries.c.content)).mappings().all()
    existing = get_post_tags(connection, [post["id"] for post in posts])
    applied = 0
    for post in posts:
        if existing.get(post["id"]):
            continue
        replace_tags(connection, post["id"], classify_inquiry(post["title"], post["content"]))
        applied += 1
    return applied


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--local", action="store_true", help="Classify only the local inquiry SQLite database")
    args = parser.parse_args()
    if not args.local:
        parser.error("Use --local. Shared database classification requires a separate reviewed migration.")
    path = Path(__file__).resolve().parent / ".local" / "inquiries.sqlite3"
    if not path.exists():
        parser.error("Local inquiry database does not exist")
    os.environ["INQUIRY_SQLITE_PATH"] = str(path)
    engine = database_engine()
    with engine.begin() as connection:
        applied = classify_existing(connection)
        posts = connection.execute(select(inquiries.c.id)).scalars().all()
        tags = get_post_tags(connection, posts)
    counts = Counter(tag for values in tags.values() for tag in values)
    print(f"Classified {applied} inquiries; {len(posts)} inquiries preserved.")
    for tag, label in TAG_LABELS.items():
        print(f"{label}: {counts[tag]}")


if __name__ == "__main__":
    main()
