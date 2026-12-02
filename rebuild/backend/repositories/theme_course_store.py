"""Load themed Busan itineraries from Drive and search them with a local FAISS index."""

import csv
import hashlib
import html
import json
import os
import re
import shutil
import threading
from pathlib import Path

import requests
from langchain_core.documents import Document
from langchain_community.vectorstores import FAISS
from langchain_community.vectorstores.utils import DistanceStrategy
from langchain_huggingface import HuggingFaceEmbeddings


BACKEND_DIR = Path(__file__).resolve().parents[1]
RUNTIME_DIR = BACKEND_DIR / ".runtime" / "theme-courses"
SOURCE_CACHE = RUNTIME_DIR / "busan_theme_trip.csv"
INDEX_DIR = RUNTIME_DIR / "faiss"
MANIFEST_PATH = RUNTIME_DIR / "manifest.json"
DEFAULT_MODEL = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
INDEX_VERSION = 2
CONTENT_COLUMNS = (
    "MAIN_TITLE",
    "CATE2_NM",
    "GUGUN_NM",
    "PLACE",
    "TITLE",
    "SUBTITLE",
    "ADDR1",
    "TRFC_INFO",
    "USAGE_DAY_WEEK_AND_TIME",
    "ITEMCNTNTS",
)
METADATA_COLUMNS = (
    "UC_SEQ",
    "MAIN_TITLE",
    "TITLE",
    "SUBTITLE",
    "GUGUN_NM",
    "CATE2_NM",
    "LAT",
    "LNG",
    "PLACE",
    "ADDR1",
    "TRFC_INFO",
    "USAGE_DAY",
    "HLDY_INFO",
    "USAGE_DAY_WEEK_AND_TIME",
    "USAGE_AMOUNT",
    "HOMEPAGE_URL",
    "MAIN_IMG_NORMAL",
)

_lock = threading.RLock()
_documents = None
_store = None
_source_digest = None
_drive_loaded = False


def _configured_source_path():
    value = os.getenv("BUSAN_THEME_TRIP_CSV_PATH", "").strip()
    if not value:
        return None
    path = Path(value).expanduser()
    return path if path.is_absolute() else BACKEND_DIR / path


def _download_drive_csv(file_id: str, destination: Path) -> None:
    credentials_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS", "").strip()
    if credentials_path:
        import google.auth
        from google.auth.transport.requests import AuthorizedSession

        credentials, _ = google.auth.default(
            scopes=["https://www.googleapis.com/auth/drive.readonly"]
        )
        response = AuthorizedSession(credentials).get(
            f"https://www.googleapis.com/drive/v3/files/{file_id}",
            params={"alt": "media"},
            timeout=60,
        )
    else:
        # Use this path only for a Drive file shared as "Anyone with the link".
        response = requests.get(
            "https://drive.google.com/uc",
            params={"export": "download", "id": file_id},
            timeout=60,
        )
    response.raise_for_status()
    if response.content.lstrip().lower().startswith((b"<!doctype html", b"<html")):
        raise ValueError(503, "Google Drive에서 CSV를 받지 못했습니다. 파일 ID와 읽기 권한을 확인해 주세요.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = destination.with_suffix(".tmp")
    temporary.write_bytes(response.content)
    temporary.replace(destination)


def _ensure_source_csv() -> Path:
    global _drive_loaded
    file_id = os.getenv("BUSAN_THEME_TRIP_DRIVE_FILE_ID", "").strip()
    if file_id:
        if not _drive_loaded or not SOURCE_CACHE.is_file():
            try:
                _download_drive_csv(file_id, SOURCE_CACHE)
                _drive_loaded = True
            except ValueError:
                raise
            except Exception as error:
                raise ValueError(503, "Google Drive 원본 CSV를 가져오지 못했습니다. 파일 ID와 접근 권한을 확인해 주세요.") from error
        return SOURCE_CACHE

    source = _configured_source_path()
    if source and source.is_file():
        if source.resolve() != SOURCE_CACHE.resolve():
            RUNTIME_DIR.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, SOURCE_CACHE)
        return SOURCE_CACHE

    if SOURCE_CACHE.is_file():
        return SOURCE_CACHE
    raise ValueError(
        503,
        "코스 CSV가 설정되지 않았습니다. Drive 파일 ID 또는 BUSAN_THEME_TRIP_CSV_PATH를 설정해 주세요.",
    )


def _plain_text(value: str) -> str:
    value = re.sub(r"<[^>]*>", " ", value or "")
    value = html.unescape(value)
    return re.sub(r"\s+", " ", value).strip()


def _read_documents(path: Path) -> list[Document]:
    documents = []
    try:
        with path.open("r", encoding="utf-8-sig", newline="") as source:
            for row_number, row in enumerate(csv.DictReader(source), start=1):
                metadata = {
                    key: (row.get(key) or "").strip()
                    for key in METADATA_COLUMNS
                }
                if not metadata["UC_SEQ"]:
                    metadata["UC_SEQ"] = str(row_number)
                if not metadata["MAIN_TITLE"]:
                    continue
                content = "\n".join(
                    f"{key}: {_plain_text(row.get(key, ''))}"
                    for key in CONTENT_COLUMNS
                    if _plain_text(row.get(key, ""))
                )
                documents.append(Document(page_content=content, metadata=metadata))
    except (OSError, UnicodeError, csv.Error) as error:
        raise ValueError(503, "테마 코스 CSV를 읽지 못했습니다. UTF-8 CSV인지 확인해 주세요.") from error
    if not documents:
        raise ValueError(503, "테마 코스 CSV에 검색 가능한 코스가 없습니다.")
    return documents


def _file_digest(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _embedding_model():
    return HuggingFaceEmbeddings(
        model_name=os.getenv("THEME_COURSE_EMBEDDING_MODEL", DEFAULT_MODEL),
        model_kwargs={"device": "cpu"},
        encode_kwargs={"normalize_embeddings": True},
    )


def _load_store(documents: list[Document], digest: str) -> FAISS:
    model_name = os.getenv("THEME_COURSE_EMBEDDING_MODEL", DEFAULT_MODEL)
    if MANIFEST_PATH.is_file() and INDEX_DIR.is_dir():
        try:
            manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
            if (
                manifest.get("version") == INDEX_VERSION
                and manifest.get("sha256") == digest
                and manifest.get("model") == model_name
            ):
                return FAISS.load_local(
                    str(INDEX_DIR),
                    _embedding_model(),
                    allow_dangerous_deserialization=True,
                )
        except Exception:
            pass

    embeddings = _embedding_model()
    store = FAISS.from_documents(
        documents,
        embedding=embeddings,
        distance_strategy=DistanceStrategy.COSINE,
    )
    RUNTIME_DIR.mkdir(parents=True, exist_ok=True)
    store.save_local(str(INDEX_DIR))
    MANIFEST_PATH.write_text(
        json.dumps(
            {
                "version": INDEX_VERSION,
                "sha256": digest,
                "model": model_name,
                "documents": len(documents),
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )
    return store


def _load_resources(include_store: bool = True):
    global _documents, _store, _source_digest
    with _lock:
        path = _ensure_source_csv()
        digest = _file_digest(path)
        if _documents is None or _source_digest != digest:
            _documents = _read_documents(path)
            _source_digest = digest
            _store = None
        if include_store and _store is None:
            try:
                _store = _load_store(_documents, digest)
            except Exception as error:
                raise ValueError(
                    503,
                    "로컬 임베딩 모델 또는 FAISS 인덱스를 준비하지 못했습니다. 모델 다운로드 가능 여부와 설정을 확인해 주세요.",
                ) from error
        return _documents, _store


def get_filter_options() -> dict:
    documents, _ = _load_resources(include_store=False)
    return get_filter_options_from_documents(documents)


def search_courses(question: str, district: str = "", theme: str = "", limit: int = 5) -> list[dict]:
    documents, store = _load_resources()
    options = get_filter_options_from_documents(documents)
    if district and district not in options["districts"]:
        raise ValueError(400, "CSV에 없는 구군입니다. 구군 선택을 확인해 주세요.")
    if theme and theme not in options["themes"]:
        raise ValueError(400, "CSV에 없는 테마입니다. 테마 선택을 확인해 주세요.")

    # Restrict candidates before semantic ranking so another district cannot leak in.
    eligible = [
        document for document in documents
        if (not district or document.metadata.get("GUGUN_NM") == district)
        and (not theme or document.metadata.get("CATE2_NM") == theme)
    ]
    if not eligible:
        return []
    ranked = store.similarity_search(question, k=len(documents))
    eligible_ids = {document.metadata["UC_SEQ"] for document in eligible}
    filtered = []
    for document in ranked:
        if document.metadata.get("UC_SEQ") in eligible_ids:
            filtered.append(document)
            if len(filtered) == limit:
                break
    return [_serialize_course(document, rank) for rank, document in enumerate(filtered, start=1)]


def find_place_details(place_names: list[str]) -> dict[str, dict]:
    """Return exact CSV place matches keyed by normalized place name."""
    documents, _ = _load_resources(include_store=False)
    targets = {
        re.sub(r"[^0-9a-z가-힣]", "", name.casefold())
        for name in place_names
        if name
    }
    matches = {}
    for document in documents:
        metadata = document.metadata
        aliases = [metadata.get("MAIN_TITLE", ""), metadata.get("TITLE", ""), metadata.get("SUBTITLE", "")]
        aliases.extend(re.split(r"[,，、→>+/|\n]+", metadata.get("PLACE", "")))
        normalized_aliases = {
            re.sub(r"[^0-9a-z가-힣]", "", alias.casefold())
            for alias in aliases
            if alias
        }
        for target in targets & normalized_aliases:
            current = matches.get(target)
            image = metadata.get("MAIN_IMG_NORMAL", "")
            if current is None or (not current.get("image") and image):
                matches[target] = _serialize_course(document, 1)
    return matches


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
