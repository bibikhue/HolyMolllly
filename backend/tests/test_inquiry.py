import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, inspect, select, text
from sqlalchemy.pool import StaticPool

from backend.main import app
from backend.inquiry.router import ATTEMPTS, SESSIONS, get_engine, get_post_tags, initialize_database, inquiries, inquiry_tags, metadata, password_hash, replace_tags
from backend.inquiry.classify import SPECIFIED_TAGS, classify_existing, classify_inquiry

BASE = "/api/v1/inquiry"
HEADERS = {"X-Inquiry-Request": "1", "Origin": "http://testserver"}
PASSWORD = "test-inquiry-password"


@pytest.fixture
def client(monkeypatch):
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    metadata.create_all(engine)
    app.dependency_overrides[get_engine] = lambda: engine
    monkeypatch.setenv("INQUIRY_ADMIN_USERNAME", "admin")
    monkeypatch.setenv("INQUIRY_ADMIN_PASSWORD_HASH", password_hash("admin-test-password"))
    ATTEMPTS.clear()
    SESSIONS.clear()
    with TestClient(app, headers=HEADERS) as test_client:
        test_client.engine = engine
        yield test_client
    app.dependency_overrides.pop(get_engine, None)
    engine.dispose()
    ATTEMPTS.clear()
    SESSIONS.clear()


def create(client, **changes):
    payload = dict(title="공개 제목", content="비공개 질문 xyz-secret", author="닉네임", password=PASSWORD)
    payload.update(changes)
    response = client.post(BASE + "/items", json=payload)
    assert response.status_code == 201
    return response.json()["id"]


def login(client):
    response = client.post(BASE + "/admin/login", json=dict(username="admin", password="admin-test-password"))
    assert response.status_code == 200
    assert "HttpOnly" in response.headers["set-cookie"]
    assert "SameSite=strict" in response.headers["set-cookie"]


def test_public_metadata_and_private_search(client):
    create(client)
    response = client.get(BASE + "/items")
    item = response.json()["items"][0]
    assert set(item) == {"id", "title", "author", "created_at", "has_answer", "tags"}
    assert item["tags"] == []
    assert item["has_answer"] is False
    assert response.json()["counts"] == {"all": 1, "pending": 1, "answered": 0}
    assert "xyz-secret" not in response.text
    assert response.headers["cache-control"] == "no-store"
    assert client.get(BASE + "/items?q=xyz-secret").json()["total"] == 0
    assert client.get(BASE + "/items?q=닉네임").json()["total"] == 1


def test_unlock_and_password_not_stored_plaintext(client):
    post_id = create(client)
    assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": "wrong-password"}).status_code == 403
    response = client.post(f"{BASE}/items/{post_id}/unlock", json={"password": PASSWORD})
    assert response.status_code == 200
    assert response.json()["content"].endswith("xyz-secret")
    assert "password_hash" not in response.json()
    with client.engine.connect() as connection:
        stored = connection.execute(select(inquiries.c.password_hash)).scalar_one()
    assert stored != PASSWORD
    assert stored.startswith("pbkdf2_sha256$")


def test_admin_only_answer_and_logout_revokes_cookie(client):
    post_id = create(client)
    detail_url = f"{BASE}/admin/items/{post_id}"
    answer_url = detail_url + "/answer"
    assert client.get(detail_url).status_code == 401
    assert client.put(answer_url, json={"content": "답변"}).status_code == 401
    client.cookies.set("inquiry_admin_session", "forged", path="/api/v1/inquiry")
    assert client.get(detail_url).status_code == 401
    client.cookies.clear()
    login(client)
    assert client.get(detail_url).status_code == 200
    response = client.put(answer_url, json={"content": "비공개 답변"})
    assert response.json()["answer"] == "비공개 답변"
    listing = client.get(BASE + "/items")
    assert listing.json()["items"][0]["has_answer"] is True
    assert listing.json()["counts"] == {"all": 1, "pending": 0, "answered": 1}
    assert set(listing.json()["items"][0]) == {"id", "title", "author", "created_at", "has_answer", "tags"}
    assert "비공개 답변" not in listing.text
    assert "xyz-secret" not in listing.text
    assert "password_hash" not in listing.text
    assert client.put(answer_url, json={"content": "수정된 답변"}).status_code == 200
    assert client.get(BASE + "/items").json()["items"][0]["has_answer"] is True
    assert client.put(answer_url, json={"content": "비공개 답변"}).status_code == 200
    assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": PASSWORD}).json()["answer"] == "비공개 답변"
    saved_cookie = client.cookies.get("inquiry_admin_session")
    assert client.post(BASE + "/admin/logout").status_code == 200
    client.cookies.set("inquiry_admin_session", saved_cookie, path="/api/v1/inquiry")
    assert client.get(detail_url).status_code == 401


def test_session_expiry_and_bad_admin_login(client, monkeypatch):
    assert client.post(BASE + "/admin/login", json=dict(username="admin", password="incorrect-password")).status_code == 401
    login(client)
    assert client.get(BASE + "/admin/session").json()["authenticated"]
    for token in SESSIONS:
        SESSIONS[token] = 0
    assert not client.get(BASE + "/admin/session").json()["authenticated"]
    monkeypatch.delenv("INQUIRY_ADMIN_PASSWORD_HASH")
    assert client.post(BASE + "/admin/login", json=dict(username="admin", password="admin-test-password")).status_code == 503


def test_validation_csrf_and_empty_fields(client):
    for changes in ({"title": " "}, {"author": " "}, {"content": " "}, {"password": "short"}, {"title": "x" * 101}):
        payload = dict(title="title", author="author", content="content", password=PASSWORD)
        payload.update(changes)
        assert client.post(BASE + "/items", json=payload).status_code == 422
    payload = dict(title="title", author="author", content="content", password=PASSWORD)
    assert client.post(BASE + "/items", json=payload, headers={"Origin": "https://untrusted.example"}).status_code == 403
    with TestClient(app) as other:
        assert other.post(BASE + "/items", json=payload).status_code == 403


def test_pagination_literal_search_and_no_legacy_seeding(client):
    assert client.get(BASE + "/items").json()["total"] == 0
    assert client.get(BASE + "/items").json()["counts"] == {"all": 0, "pending": 0, "answered": 0}
    for index in range(6):
        create(client, title=f"제목{index}")
    first = client.get(BASE + "/items").json()
    second = client.get(BASE + "/items?page=2").json()
    assert len(first["items"]) == 5
    assert len(second["items"]) == 1
    assert first["total"] == 6
    assert client.get(BASE + "/items?q=%").json()["total"] == 0
    assert client.get(BASE + "/items?page=999").json()["page"] == 2


def test_password_guess_rate_limit(client):
    post_id = create(client)
    for _ in range(20):
        assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": "wrong-password"}).status_code == 403
    assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": PASSWORD}).status_code == 429


def test_status_filter_search_and_pagination(client):
    ids = [create(client, title=f"{'target' if index in (0, 6) else 'other'} {index}") for index in range(12)]
    with client.engine.begin() as connection:
        connection.execute(inquiries.update().where(inquiries.c.id.in_(ids[:6])).values(answer="비공개 답변"))
    assert client.get(BASE + "/items?status=all").json()["total"] == 12
    for status, answered in (("pending", False), ("answered", True)):
        first = client.get(BASE + f"/items?status={status}").json()
        second = client.get(BASE + f"/items?status={status}&page=2").json()
        assert first["total"] == second["total"] == 6
        assert first["counts"] == second["counts"] == {"all": 12, "pending": 6, "answered": 6}
        assert len(first["items"]) == 5 and len(second["items"]) == 1
        assert all(item["has_answer"] is answered for item in first["items"] + second["items"])
        assert {item["id"] for item in first["items"]}.isdisjoint(item["id"] for item in second["items"])
        matched = client.get(BASE + f"/items?status={status}&q=target&page=2").json()
        assert matched["total"] == 1 and matched["page"] == 1
        assert matched["counts"] == {"all": 2, "pending": 1, "answered": 1}
        assert matched["items"][0]["has_answer"] is answered
        assert client.get(BASE + f"/items?status={status}&q=닉네임").json()["total"] == 6
        assert client.get(BASE + f"/items?status={status}&q=비공개").json()["total"] == 0
        assert client.get(BASE + f"/items?status={status}&q=비공개").json()["counts"] == {"all": 0, "pending": 0, "answered": 0}
    assert client.get(BASE + "/items?status=invalid").status_code == 422


def test_owner_edit_rechecks_password_and_preserves_answer(client):
    post_id = create(client)
    with client.engine.begin() as connection:
        connection.execute(inquiries.update().where(inquiries.c.id == post_id).values(answer="기존 답변", answered_at="2026-12-15T00:00:00+00:00"))
        original = dict(connection.execute(select(inquiries).where(inquiries.c.id == post_id)).mappings().one())
    data = dict(title="수정 제목", content="수정 본문", author="수정 닉네임", password="wrong-password")
    url = f"{BASE}/items/{post_id}"
    assert client.put(url, json=data).status_code == 403
    data.pop("password")
    assert client.put(url, json=data).status_code == 422
    data["password"] = PASSWORD
    result = client.put(url, json=data)
    assert result.status_code == 200
    post = result.json()
    assert post["title"] == "수정 제목" and post["content"] == "수정 본문" and post["author"] == "수정 닉네임"
    assert post["answer"] == "기존 답변" and post["answered_at"] == original["answered_at"]
    assert post["created_at"] == original["created_at"] and post["updated_at"]
    assert client.post(url + "/unlock", json={"password": PASSWORD}).json()["updated_at"] == post["updated_at"]
    with client.engine.connect() as connection:
        assert connection.execute(select(inquiries.c.password_hash).where(inquiries.c.id == post_id)).scalar_one() == original["password_hash"]
    listing = client.get(BASE + "/items?q=수정").json()
    assert listing["counts"] == {"all": 1, "pending": 0, "answered": 1}
    assert "content" not in listing["items"][0] and "updated_at" not in listing["items"][0]


def test_owner_delete_requires_own_password_and_updates_counts(client):
    first = create(client)
    second = create(client, password="other-owner-password")
    with client.engine.begin() as connection:
        connection.execute(inquiries.update().where(inquiries.c.id == first).values(answer="삭제할 답변"))
    assert client.request("DELETE", f"{BASE}/items/{second}", json={"password": PASSWORD}).status_code == 403
    assert client.request("DELETE", f"{BASE}/items/{first}", json={}).status_code == 422
    response = client.request("DELETE", f"{BASE}/items/{first}", json={"password": PASSWORD})
    assert response.status_code == 200 and response.json() == {"deleted": True}
    assert client.get(BASE + "/items").json()["counts"] == {"all": 1, "pending": 1, "answered": 0}
    assert client.post(f"{BASE}/items/{first}/unlock", json={"password": PASSWORD}).status_code == 404
    assert client.put(f"{BASE}/items/{first}", json=dict(title="t", content="c", author="a", password=PASSWORD)).status_code == 404
    with client.engine.connect() as connection:
        assert connection.execute(select(inquiries).where(inquiries.c.id == first)).first() is None
    assert client.post(f"{BASE}/items/{second}/unlock", json={"password": "other-owner-password"}).status_code == 200


def test_existing_table_migration_preserves_posts():
    engine = create_engine("sqlite://", poolclass=StaticPool)
    with engine.begin() as connection:
        connection.execute(text("CREATE TABLE inquiry_posts (id VARCHAR(64) PRIMARY KEY, title VARCHAR(100), author VARCHAR(30), content TEXT, password_hash VARCHAR(200), created_at VARCHAR(40), answer TEXT, answered_at VARCHAR(40))"))
        connection.execute(text("INSERT INTO inquiry_posts (id,title,content,answer) VALUES ('legacy','보존할 제목','보존할 질문','보존할 답변')"))
    initialize_database(engine)
    initialize_database(engine)
    assert "updated_at" in {column["name"] for column in inspect(engine).get_columns("inquiry_posts")}
    with engine.connect() as connection:
        post = connection.execute(select(inquiries)).mappings().one()
        assert post["title"] == "보존할 제목" and post["content"] == "보존할 질문" and post["answer"] == "보존할 답변"
        assert post["updated_at"] is None
    engine.dispose()


def test_owner_password_change_preserves_post_and_invalidates_old_password(client):
    post_id = create(client)
    with client.engine.begin() as connection:
        connection.execute(inquiries.update().where(inquiries.c.id == post_id).values(
            answer="보존할 답변", answered_at="2026-12-15T01:00:00+00:00", updated_at="2026-12-15T00:30:00+00:00"))
        before = dict(connection.execute(select(inquiries).where(inquiries.c.id == post_id)).mappings().one())
    new_password = "new-owner-password"
    response = client.put(f"{BASE}/items/{post_id}/password", json=dict(
        password=PASSWORD, new_password=new_password, confirm_password=new_password))
    assert response.status_code == 200 and response.json() == {"changed": True}
    assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": PASSWORD}).status_code == 403
    assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": new_password}).status_code == 200
    assert client.request("DELETE", f"{BASE}/items/{post_id}", json={"password": PASSWORD}).status_code == 403
    with client.engine.connect() as connection:
        after = dict(connection.execute(select(inquiries).where(inquiries.c.id == post_id)).mappings().one())
    assert after["password_hash"] != before["password_hash"]
    assert after["password_hash"] != new_password
    assert {key: value for key, value in after.items() if key != "password_hash"} == {key: value for key, value in before.items() if key != "password_hash"}
    assert client.get(BASE + "/items").json()["counts"] == {"all": 1, "pending": 0, "answered": 1}
    assert client.request("DELETE", f"{BASE}/items/{post_id}", json={"password": new_password}).status_code == 200


def test_password_change_validation_does_not_change_credentials(client):
    post_id = create(client)
    url = f"{BASE}/items/{post_id}/password"
    valid = dict(password=PASSWORD, new_password="new-owner-password", confirm_password="new-owner-password")
    cases = [
        ({**valid, "password": "incorrect-password"}, 403),
        ({**valid, "confirm_password": "different-password"}, 422),
        ({**valid, "new_password": PASSWORD, "confirm_password": PASSWORD}, 422),
        ({**valid, "new_password": "short", "confirm_password": "short"}, 422),
        ({"new_password": "new-owner-password", "confirm_password": "new-owner-password"}, 422),
    ]
    for body, status in cases:
        assert client.put(url, json=body).status_code == status
        assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": PASSWORD}).status_code == 200
    other = create(client, password="other-owner-password")
    assert client.put(f"{BASE}/items/{other}/password", json=valid).status_code == 403


def test_admin_tags_permissions_validation_and_preservation(client):
    post_id = create(client)
    url = f"{BASE}/admin/items/{post_id}/tags"
    assert client.put(url, json={"tags": ["service", "map"]}).status_code == 401
    login(client)
    with client.engine.connect() as connection:
        before = dict(connection.execute(select(inquiries).where(inquiries.c.id == post_id)).mappings().one())
    response = client.put(url, json={"tags": ["map", "service", "service"]})
    assert response.status_code == 200
    assert response.json()["tags"] == ["service", "map"]
    assert client.put(url, json={"tags": ["unknown"]}).status_code == 422
    with client.engine.connect() as connection:
        assert before == dict(connection.execute(select(inquiries).where(inquiries.c.id == post_id)).mappings().one())
    listing = client.get(BASE + "/items").json()["items"][0]
    assert listing["tags"] == ["service", "map"] and "content" not in listing
    assert client.post(f"{BASE}/items/{post_id}/unlock", json={"password": PASSWORD}).json()["tags"] == ["service", "map"]
    owner_edit = dict(title="owner", content="content", author="author", password=PASSWORD)
    assert client.put(f"{BASE}/items/{post_id}", json={**owner_edit, "tags": []}).status_code == 422
    assert client.put(f"{BASE}/items/{post_id}", json=owner_edit).json()["tags"] == ["service", "map"]
    assert client.put(url, json={"tags": []}).json()["tags"] == []
    assert client.get(BASE + "/items?tag=untagged").json()["total"] == 1


def test_tag_status_search_counts_and_pagination(client):
    ids = [create(client, title=f"{'target' if index < 2 else 'other'} {index}") for index in range(8)]
    with client.engine.begin() as connection:
        for index, post_id in enumerate(ids):
            replace_tags(connection, post_id, ["service", "map"] if index == 0 else ["service"] if index < 6 else ["map"] if index == 6 else [])
        connection.execute(inquiries.update().where(inquiries.c.id.in_([ids[0], ids[6]])).values(answer="secret answer"))
    first = client.get(BASE + "/items?tag=service").json()
    second = client.get(BASE + "/items?tag=service&page=2").json()
    assert first["counts"] == {"all": 6, "pending": 5, "answered": 1}
    assert first["tag_counts"] == {"all": 8, "untagged": 1, "service": 6, "map": 2, "info": 0}
    assert second["tag_counts"] == first["tag_counts"]
    assert client.get(BASE + "/items?tag=map").json()["tag_counts"] == first["tag_counts"]
    assert client.get(BASE + "/items?status=answered&tag=info").json()["tag_counts"] == {
        "all": 2, "untagged": 0, "service": 1, "map": 2, "info": 0}
    assert client.get(BASE + "/items?status=pending").json()["tag_counts"] == {
        "all": 6, "untagged": 1, "service": 5, "map": 0, "info": 0}
    assert first["total"] == 6 and len(first["items"]) == 5 and len(second["items"]) == 1
    assert all("service" in item["tags"] for item in first["items"] + second["items"])
    assert client.get(BASE + "/items?tag=map").json()["counts"] == {"all": 2, "pending": 0, "answered": 2}
    combined = client.get(BASE + "/items?tag=service&status=pending&q=target").json()
    assert combined["total"] == 1 and combined["counts"] == {"all": 2, "pending": 1, "answered": 1}
    assert combined["tag_counts"] == {"all": 1, "untagged": 0, "service": 1, "map": 0, "info": 0}
    assert client.get(BASE + "/items?q=secret").json()["tag_counts"] == dict.fromkeys(first["tag_counts"], 0)
    assert client.get(BASE + "/items?tag=service&q=secret").json()["total"] == 0
    assert client.get(BASE + "/items?tag=info").json()["total"] == 0
    assert client.get(BASE + "/items?tag=untagged").json()["total"] == 1
    assert client.get(BASE + "/items?tag=unknown").status_code == 422
    assert client.request("DELETE", f"{BASE}/items/{ids[0]}", json={"password": PASSWORD}).status_code == 200
    assert client.get(BASE + "/items").json()["tag_counts"] == {
        "all": 7, "untagged": 1, "service": 5, "map": 1, "info": 0}
    with client.engine.connect() as connection:
        assert connection.execute(select(inquiry_tags).where(inquiry_tags.c.inquiry_id == ids[0])).first() is None


@pytest.mark.parametrize("title,tags", list(SPECIFIED_TAGS.items()))
def test_specified_classification(title, tags):
    assert classify_inquiry(title, "") == tags


def test_automatic_classification_preserves_data_and_admin_tags(client):
    first = create(client, title="지하철 길찾기를 지도에서 보고 싶어요")
    second = create(client, title="기준월과 집계 방식이 궁금합니다")
    third = create(client, title="파일 다운로드 기능이 필요해요")
    with client.engine.begin() as connection:
        before = connection.execute(select(inquiries).order_by(inquiries.c.id)).mappings().all()
        replace_tags(connection, third, ["info"])
        assert classify_existing(connection) == 2
        assert classify_existing(connection) == 0
        tags = get_post_tags(connection, [first, second, third])
        assert tags == {first: ["service", "map"], second: ["info"], third: ["info"]}
        assert before == connection.execute(select(inquiries).order_by(inquiries.c.id)).mappings().all()
