"""Public metadata only; private content requires a password or an admin session."""

import hashlib
import hmac
import os
import secrets
import threading
import time
from datetime import datetime, timezone
from functools import lru_cache
from pathlib import Path
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response
from pydantic import BaseModel, ConfigDict, Field, field_validator
from sqlalchemy import Column, MetaData, String, Table, Text, create_engine, func, inspect, select, text
from sqlalchemy.exc import SQLAlchemyError

from backend.core.db import create_db_engine


metadata = MetaData()
TagId = Literal["service", "map", "info"]
TAG_LABELS = {"service": "서비스 개선", "map": "지도상 추가 데이터", "info": "정보 안내"}
inquiries = Table(
    "inquiry_posts", metadata,
    Column("id", String(64), primary_key=True),
    Column("title", String(100), nullable=False),
    Column("author", String(30), nullable=False),
    Column("content", Text, nullable=False),
    Column("password_hash", String(200), nullable=False),
    Column("created_at", String(40), nullable=False),
    Column("answer", Text, nullable=False, default=""),
    Column("answered_at", String(40), nullable=True),
    Column("updated_at", String(40), nullable=True),
)
inquiry_tags = Table(
    "inquiry_post_tags", metadata,
    Column("inquiry_id", String(64), primary_key=True),
    Column("tag", String(32), primary_key=True),
)
COOKIE = "inquiry_admin_session"
SESSIONS = {}
ATTEMPTS = {}
LOCK = threading.Lock()


def password_hash(password):
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 310000).hex()
    return f"pbkdf2_sha256$310000${salt}${digest}"


def password_matches(password, encoded):
    try:
        algorithm, iterations, salt, expected = encoded.split("$")
        if algorithm != "pbkdf2_sha256" or int(iterations) != 310000:
            return False
        digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), int(iterations)).hex()
        return hmac.compare_digest(digest, expected)
    except (ValueError, TypeError):
        return False


def guard(request: Request, response: Response):
    response.headers["Cache-Control"] = "no-store"
    if request.method != "GET":
        if request.headers.get("x-inquiry-request") != "1":
            raise HTTPException(403, "요청을 확인할 수 없습니다.")
        origin = request.headers.get("origin")
        allowed = {f"{request.url.scheme}://{request.headers.get('host', '')}"}
        allowed.update(x.strip() for x in os.getenv("INQUIRY_ALLOWED_ORIGINS", "").split(",") if x.strip())
        if origin and origin not in allowed:
            raise HTTPException(403, "허용되지 않은 요청입니다.")


router = APIRouter(dependencies=[Depends(guard)])


def initialize_database(engine):
    metadata.create_all(engine)
    # Add one nullable field to legacy tables; never rebuild or clear existing posts.
    if "updated_at" not in {column["name"] for column in inspect(engine).get_columns("inquiry_posts")}:
        with engine.begin() as connection:
            connection.execute(text("ALTER TABLE inquiry_posts ADD COLUMN updated_at VARCHAR(40) NULL"))


@lru_cache(maxsize=1)
def database_engine():
    local_path = os.getenv("INQUIRY_SQLITE_PATH")
    if local_path:
        path = Path(local_path).resolve()
        path.parent.mkdir(parents=True, exist_ok=True)
        engine = create_engine("sqlite:///" + path.as_posix(), connect_args={"check_same_thread": False})
    else:
        engine = create_db_engine()
    if engine is None:
        raise RuntimeError("inquiry database is not configured")
    initialize_database(engine)
    return engine


def get_engine():
    try:
        return database_engine()
    except Exception:
        raise HTTPException(503, "문의 서비스를 준비 중입니다. 잠시 후 다시 시도해 주세요.") from None


def connect(engine=Depends(get_engine)):
    try:
        with engine.begin() as connection:
            yield connection
    except SQLAlchemyError:
        raise HTTPException(503, "문의를 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.") from None


def rate_limit(request, action, limit, seconds):
    # Count attempts, not successes. Never trust an arbitrary forwarded IP header.
    key = (request.client.host if request.client else "unknown", action)
    now = time.monotonic()
    with LOCK:
        for old_key in list(ATTEMPTS):
            if ATTEMPTS[old_key][1] <= now:
                del ATTEMPTS[old_key]
        count, expires = ATTEMPTS.get(key, (0, now + seconds))
        if count >= limit:
            raise HTTPException(429, "시도 횟수가 많습니다. 잠시 후 다시 시도해 주세요.")
        ATTEMPTS[key] = (count + 1, expires)


def is_admin(request):
    token = request.cookies.get(COOKIE, "")
    with LOCK:
        now = time.monotonic()
        for old_token in list(SESSIONS):
            if SESSIONS[old_token] <= now:
                del SESSIONS[old_token]
        return bool(token and token in SESSIONS)


def require_admin(request: Request):
    if not is_admin(request):
        raise HTTPException(401, "관리자 로그인이 필요합니다.")


class Payload(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Unlock(Payload):
    password: str = Field(min_length=8, max_length=128)


class PasswordChange(Unlock):
    new_password: str = Field(min_length=8, max_length=128)
    confirm_password: str = Field(min_length=8, max_length=128)


class NewInquiry(Unlock):
    title: str = Field(min_length=1, max_length=100)
    content: str = Field(min_length=1, max_length=2000)
    author: str = Field(min_length=1, max_length=30)

    @field_validator("title", "content", "author")
    @classmethod
    def nonempty(cls, value):
        if not value.strip():
            raise ValueError("공백만 입력할 수 없습니다.")
        return value.strip()


class Login(Unlock):
    username: str = Field(min_length=1, max_length=100)


class Answer(Payload):
    content: str = Field(min_length=1, max_length=2000)

    @field_validator("content")
    @classmethod
    def nonempty(cls, value):
        if not value.strip():
            raise ValueError("답변 내용을 입력해 주세요.")
        return value.strip()


class Tags(Payload):
    tags: list[TagId] = Field(max_length=3)

    @field_validator("tags")
    @classmethod
    def unique_tags(cls, values):
        return [tag for tag in TAG_LABELS if tag in values]


def get_post_tags(connection, post_ids):
    if not post_ids:
        return {}
    rows = connection.execute(select(inquiry_tags).where(inquiry_tags.c.inquiry_id.in_(post_ids))).mappings()
    result = {}
    for row in rows:
        result.setdefault(row["inquiry_id"], set()).add(row["tag"])
    return {post_id: [tag for tag in TAG_LABELS if tag in tags] for post_id, tags in result.items()}


def replace_tags(connection, post_id, tags):
    connection.execute(inquiry_tags.delete().where(inquiry_tags.c.inquiry_id == post_id))
    if tags:
        connection.execute(inquiry_tags.insert(), [{"inquiry_id": post_id, "tag": tag} for tag in tags])


def find_post(connection, post_id):
    post = connection.execute(select(inquiries).where(inquiries.c.id == post_id)).mappings().first()
    if post is None:
        raise HTTPException(404, "문의를 찾을 수 없습니다.")
    return post


def public_post(post, tags=()):
    return {**{key: post[key] for key in ("id", "title", "author", "created_at")},
            "has_answer": bool(post["has_answer"] if "has_answer" in post else post["answer"]), "tags": list(tags)}


def private_post(post, connection):
    tags = get_post_tags(connection, [post["id"]]).get(post["id"], [])
    return {**public_post(post, tags), "content": post["content"], "answer": post["answer"],
            "answered_at": post["answered_at"], "updated_at": post["updated_at"]}


@router.get("/items")
def list_inquiries(page: int = Query(1, ge=1), q: str = Query("", max_length=100),
                   status: Literal["all", "pending", "answered"] = Query("all"),
                   tag: Literal["all", "untagged", "service", "map", "info"] = Query("all"), connection=Depends(connect)):
    condition = inquiries.c.title.contains(q.strip(), autoescape=True) | inquiries.c.author.contains(q.strip(), autoescape=True)
    tag_condition = condition
    if status == "pending":
        tag_condition = tag_condition & (inquiries.c.answer == "")
    elif status == "answered":
        tag_condition = tag_condition & (inquiries.c.answer != "")
    tag_counts = {"all": connection.execute(select(func.count()).select_from(inquiries).where(tag_condition)).scalar_one(),
                  "untagged": 0, **dict.fromkeys(TAG_LABELS, 0)}
    tag_counts["untagged"] = connection.execute(select(func.count()).select_from(inquiries).where(
        tag_condition & ~inquiries.c.id.in_(select(inquiry_tags.c.inquiry_id)))).scalar_one()
    tag_groups = connection.execute(select(inquiry_tags.c.tag, func.count().label("count"))
                                    .select_from(inquiries.join(inquiry_tags, inquiries.c.id == inquiry_tags.c.inquiry_id))
                                    .where(tag_condition).group_by(inquiry_tags.c.tag)).mappings()
    for group in tag_groups:
        if group["tag"] in TAG_LABELS:
            tag_counts[group["tag"]] = group["count"]
    if tag == "untagged":
        condition = condition & ~inquiries.c.id.in_(select(inquiry_tags.c.inquiry_id))
    elif tag != "all":
        condition = condition & inquiries.c.id.in_(select(inquiry_tags.c.inquiry_id).where(inquiry_tags.c.tag == tag))
    answered = inquiries.c.answer != ""
    groups = connection.execute(select(answered.label("answered"), func.count().label("count"))
                                .where(condition).group_by(answered)).mappings()
    counts = {"all": 0, "pending": 0, "answered": 0}
    for group in groups:
        counts["answered" if group["answered"] else "pending"] = group["count"]
        counts["all"] += group["count"]
    if status == "pending":
        condition = condition & (inquiries.c.answer == "")
    elif status == "answered":
        condition = condition & (inquiries.c.answer != "")
    total = counts[status]
    page = min(page, max(1, (total + 4) // 5))
    rows = connection.execute(select(inquiries.c.id, inquiries.c.title, inquiries.c.author, inquiries.c.created_at,
                                     (inquiries.c.answer != "").label("has_answer"))
                              .where(condition).order_by(inquiries.c.created_at.desc(), inquiries.c.id.desc())
                              .offset((page - 1) * 5).limit(5)).mappings().all()
    tags = get_post_tags(connection, [row["id"] for row in rows])
    return {"items": [public_post(row, tags.get(row["id"], [])) for row in rows], "total": total, "page": page, "counts": counts, "tag_counts": tag_counts}


@router.post("/items", status_code=201)
def create_inquiry(body: NewInquiry, request: Request, connection=Depends(connect)):
    rate_limit(request, "create", 20, 3600)
    post = dict(id=secrets.token_urlsafe(18), title=body.title, author=body.author, content=body.content,
                password_hash=password_hash(body.password), created_at=datetime.now(timezone.utc).isoformat(), answer="", answered_at=None)
    connection.execute(inquiries.insert().values(**post))
    return public_post(post)


@router.post("/items/{post_id}/unlock")
def unlock(post_id: str, body: Unlock, request: Request, connection=Depends(connect)):
    rate_limit(request, "unlock", 20, 900)
    post = find_post(connection, post_id)
    if not password_matches(body.password, post["password_hash"]):
        raise HTTPException(403, "비밀번호가 일치하지 않습니다.")
    return private_post(post, connection)


@router.put("/items/{post_id}")
def update_inquiry(post_id: str, body: NewInquiry, request: Request, connection=Depends(connect)):
    rate_limit(request, "owner-change", 20, 900)
    post = find_post(connection, post_id)
    if not password_matches(body.password, post["password_hash"]):
        raise HTTPException(403, "비밀번호가 일치하지 않습니다.")
    connection.execute(inquiries.update().where(inquiries.c.id == post_id).values(
        title=body.title, content=body.content, author=body.author, updated_at=datetime.now(timezone.utc).isoformat()))
    return private_post(find_post(connection, post_id), connection)


@router.delete("/items/{post_id}")
def delete_inquiry(post_id: str, body: Unlock, request: Request, connection=Depends(connect)):
    rate_limit(request, "owner-change", 20, 900)
    post = find_post(connection, post_id)
    if not password_matches(body.password, post["password_hash"]):
        raise HTTPException(403, "비밀번호가 일치하지 않습니다.")
    replace_tags(connection, post_id, [])
    connection.execute(inquiries.delete().where(inquiries.c.id == post_id))
    return {"deleted": True}


@router.put("/items/{post_id}/password")
def change_password(post_id: str, body: PasswordChange, request: Request, connection=Depends(connect)):
    rate_limit(request, "owner-change", 20, 900)
    post = find_post(connection, post_id)
    if not password_matches(body.password, post["password_hash"]):
        raise HTTPException(403, "기존 비밀번호가 일치하지 않습니다.")
    if not hmac.compare_digest(body.new_password.encode(), body.confirm_password.encode()):
        raise HTTPException(422, "새 비밀번호와 확인 입력이 일치하지 않습니다.")
    if hmac.compare_digest(body.password.encode(), body.new_password.encode()):
        raise HTTPException(422, "기존 비밀번호와 다른 새 비밀번호를 입력해 주세요.")
    connection.execute(inquiries.update().where(inquiries.c.id == post_id)
                       .values(password_hash=password_hash(body.new_password)))
    return {"changed": True}


@router.get("/admin/session")
def admin_session(request: Request):
    return {"authenticated": is_admin(request)}


@router.post("/admin/login")
def login(body: Login, request: Request, response: Response):
    rate_limit(request, "login", 5, 900)
    encoded = os.getenv("INQUIRY_ADMIN_PASSWORD_HASH", "")
    username = os.getenv("INQUIRY_ADMIN_USERNAME", "admin")
    if not encoded:
        raise HTTPException(503, "관리자 계정이 설정되지 않았습니다.")
    password_valid = password_matches(body.password, encoded)
    if not (hmac.compare_digest(body.username.encode(), username.encode()) and password_valid):
        raise HTTPException(401, "아이디 또는 비밀번호를 확인해 주세요.")
    token = secrets.token_urlsafe(32)
    with LOCK:
        SESSIONS.pop(request.cookies.get(COOKIE, ""), None)
        SESSIONS[token] = time.monotonic() + 3600
    response.set_cookie(COOKIE, token, max_age=3600, httponly=True, samesite="strict",
                        secure=request.url.scheme == "https" or os.getenv("INQUIRY_COOKIE_SECURE") == "1",
                        path="/api/v1/inquiry")
    return {"authenticated": True}


@router.post("/admin/logout")
def logout(request: Request, response: Response):
    with LOCK:
        SESSIONS.pop(request.cookies.get(COOKIE, ""), None)
    response.delete_cookie(COOKIE, path="/api/v1/inquiry")
    return {"authenticated": False}


@router.get("/admin/items/{post_id}", dependencies=[Depends(require_admin)])
def admin_detail(post_id: str, connection=Depends(connect)):
    return private_post(find_post(connection, post_id), connection)


@router.put("/admin/items/{post_id}/answer", dependencies=[Depends(require_admin)])
def save_answer(post_id: str, body: Answer, connection=Depends(connect)):
    find_post(connection, post_id)
    connection.execute(inquiries.update().where(inquiries.c.id == post_id)
                       .values(answer=body.content, answered_at=datetime.now(timezone.utc).isoformat()))
    return private_post(find_post(connection, post_id), connection)


@router.put("/admin/items/{post_id}/tags", dependencies=[Depends(require_admin)])
def save_tags(post_id: str, body: Tags, connection=Depends(connect)):
    post = find_post(connection, post_id)
    replace_tags(connection, post_id, body.tags)
    return private_post(post, connection)
