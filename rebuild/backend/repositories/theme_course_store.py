"""Search the prebuilt FAISS index of themed Busan itineraries."""

import html
import json
import os
import re
import threading
from pathlib import Path

from repositories.course_selection import select_course_types
from repositories.place_enrichment import PlaceDetailsIndex

from langchain_core.documents import Document
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings


BACKEND_DIR = Path(__file__).resolve().parents[1]
INDEX_DIR = BACKEND_DIR / "vectorstore"
MANIFEST_PATH = INDEX_DIR / "manifest.json"
DEFAULT_MODEL = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
INDEX_VERSION = 2

_lock = threading.RLock()
_documents = None
_store = None
_place_detail_index = None


def _plain_text(value: str) -> str:
    value = re.sub(r"<[^>]*>", " ", value or "")
    value = html.unescape(value)
    return re.sub(r"\s+", " ", value).strip()


def _embedding_model():
    return HuggingFaceEmbeddings(
        model_name=os.getenv("THEME_COURSE_EMBEDDING_MODEL", DEFAULT_MODEL),
        model_kwargs={"device": "cpu"},
        encode_kwargs={"normalize_embeddings": True},
    )


def _load_store() -> FAISS:
    model_name = os.getenv("THEME_COURSE_EMBEDDING_MODEL", DEFAULT_MODEL)
    if not (INDEX_DIR / "index.faiss").is_file() or not (INDEX_DIR / "index.pkl").is_file():
        raise ValueError(503, "저장된 FAISS 벡터스토어가 없습니다. 먼저 인덱스를 생성해 주세요.")
    if MANIFEST_PATH.is_file():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        if manifest.get("version") != INDEX_VERSION or manifest.get("model") != model_name:
            raise ValueError(503, "FAISS 벡터스토어와 임베딩 모델 설정이 일치하지 않습니다.")
    return FAISS.load_local(
        str(INDEX_DIR),
        _embedding_model(),
        allow_dangerous_deserialization=True,
    )


def _documents_from_store(store: FAISS) -> list[Document]:
    documents = []
    for doc_id in store.index_to_docstore_id.values():
        document = store.docstore.search(doc_id)
        if isinstance(document, Document):
            documents.append(document)
    if not documents:
        raise ValueError(503, "FAISS 벡터스토어에 검색할 코스 문서가 없습니다.")
    return documents


def _load_resources():
    global _documents, _store
    with _lock:
        if _store is None:
            try:
                _store = _load_store()
                _documents = _documents_from_store(_store)
            except Exception as error:
                raise ValueError(
                    503,
                    "저장된 FAISS 벡터스토어를 불러오지 못했습니다. 인덱스 파일과 임베딩 모델 설정을 확인해 주세요.",
                ) from error
        return _documents, _store


def get_filter_options() -> dict:
    documents, _ = _load_resources()
    return get_filter_options_from_documents(documents)


def search_courses(question: str, district: str = "", theme: str = "", limit: int = 5, exclude_course_ids: list[str] | None = None, single_limit: int | None = None, multi_limit: int | None = None) -> list[dict]:
    documents, store = _load_resources()
    options = get_filter_options_from_documents(documents)
    if district and district not in options["districts"]:
        raise ValueError(400, "CSV에 없는 구군입니다. 구군 선택을 확인해 주세요.")
    if theme and theme not in options["themes"]:
        raise ValueError(400, "CSV에 없는 테마입니다. 테마 선택을 확인해 주세요.")

    metadata_filter = {}
    if district:
        metadata_filter["GUGUN_NM"] = district
    if theme:
        metadata_filter["CATE2_NM"] = theme

    # The CSV is indexed once as a complete FAISS store. Apply its metadata filter
    # during vector-store retrieval, with a full-corpus fetch so filtered matches
    # are not lost when a district/theme has few candidates.
    excluded = {str(course_id) for course_id in (exclude_course_ids or [])}
    per_type = single_limit is not None or multi_limit is not None
    ranked = store.similarity_search(
        question,
        k=len(documents) if per_type else min(limit + len(excluded), len(documents)),
        filter=metadata_filter or None,
        fetch_k=len(documents),
    )
    eligible = [document for document in ranked if str(document.metadata.get("UC_SEQ", "")) not in excluded]
    if per_type:
        serialized = [_serialize_course(document, rank) for rank, document in enumerate(eligible, start=1)]
        return select_course_types(serialized, single_limit if single_limit is not None else 10, multi_limit if multi_limit is not None else 5)
    return [_serialize_course(document, rank) for rank, document in enumerate(eligible[:limit], start=1)]


def find_place_details(place_names: list[str]) -> dict[str, dict]:
    """Merge exact-place fields and explicitly labelled sections across the index."""
    global _place_detail_index
    documents, _ = _load_resources()
    with _lock:
        if _place_detail_index is None:
            _place_detail_index = PlaceDetailsIndex([_serialize_course(document, 1) for document in documents])
        return _place_detail_index.find(place_names)


def infer_filters(question: str) -> tuple[str, str]:
    options = get_filter_options()
    normalized = re.sub(r"\s+", "", question).casefold()

    district = ""
    district_candidates = sorted(options["districts"], key=len, reverse=True)
    for candidate in district_candidates:
        compact = re.sub(r"\s+", "", candidate).casefold()
        stem = compact[:-1] if compact.endswith(("구", "군")) else compact
        if compact in normalized or (len(stem) >= 2 and stem in normalized):
            district = candidate
            break

    theme = ""
    aliases = {
        "도보여행": ("도보여행", "걷기여행", "걷는여행", "산책코스", "walking", "walk", "hiking"),
        "이색여행": ("이색여행", "색다른여행", "이색적인", "특별한여행", "unique", "unusual"),
    }
    for candidate in options["themes"]:
        compact = re.sub(r"\s+", "", candidate).casefold()
        terms = aliases.get(candidate, (candidate,))
        if compact in normalized or any(re.sub(r"\s+", "", term).casefold() in normalized for term in terms):
            theme = candidate
            break
    return district, theme


def get_filter_options_from_documents(documents: list[Document]) -> dict:
    return {
        "districts": sorted({doc.metadata.get("GUGUN_NM", "") for doc in documents if doc.metadata.get("GUGUN_NM")}),
        "themes": sorted({doc.metadata.get("CATE2_NM", "") for doc in documents if doc.metadata.get("CATE2_NM")}),
    }


def _serialize_course(document: Document, rank: int) -> dict:
    metadata = document.metadata

    def coordinate(key: str):
        try:
            return float(metadata[key]) if metadata.get(key) else None
        except (TypeError, ValueError):
            return None

    return {
        "id": metadata.get("UC_SEQ", ""),
        "title": metadata.get("MAIN_TITLE", ""),
        "headline": metadata.get("TITLE", ""),
        "subtitle": metadata.get("SUBTITLE", ""),
        "district": metadata.get("GUGUN_NM", ""),
        "theme": metadata.get("CATE2_NM", ""),
        "places": metadata.get("PLACE", ""),
        "description": _plain_text(
            document.page_content.split("ITEMCNTNTS: ", 1)[-1]
            if "ITEMCNTNTS: " in document.page_content
            else document.page_content
        ),
        "address": metadata.get("ADDR1", ""),
        "transit": metadata.get("TRFC_INFO", ""),
        "usage_day": metadata.get("USAGE_DAY", ""),
        "holiday": metadata.get("HLDY_INFO", ""),
        "operating_hours": metadata.get("USAGE_DAY_WEEK_AND_TIME", ""),
        "usage_amount": metadata.get("USAGE_AMOUNT", ""),
        "homepage": metadata.get("HOMEPAGE_URL", ""),
        "image": metadata.get("MAIN_IMG_NORMAL", ""),
        "latitude": coordinate("LAT"),
        "longitude": coordinate("LNG"),
        "rank": rank,
    }
