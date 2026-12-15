"""Run the inquiry API locally without changing the shared MariaDB settings."""

import json
import os
import secrets
from pathlib import Path

import uvicorn

from backend.inquiry.router import database_engine, password_hash


def main():
    directory = Path(__file__).resolve().parent / ".local"
    directory.mkdir(exist_ok=True)
    config_path = directory / "admin.json"
    if not config_path.exists():
        password = secrets.token_urlsafe(18)
        config_path.write_text(json.dumps({"username": "admin", "password_hash": password_hash(password)}), encoding="utf-8")
        (directory / "admin-credentials.txt").write_text(
            f"로컬 문의 관리자 계정\n아이디: admin\n비밀번호: {password}\n\n이 파일은 공유하거나 Git에 올리지 마세요.\n", encoding="utf-8")
    config = json.loads(config_path.read_text(encoding="utf-8"))
    os.environ["INQUIRY_ADMIN_USERNAME"] = config["username"]
    os.environ["INQUIRY_ADMIN_PASSWORD_HASH"] = config["password_hash"]
    os.environ["INQUIRY_SQLITE_PATH"] = str(directory / "inquiries.sqlite3")
    os.environ["INQUIRY_ALLOWED_ORIGINS"] = "http://localhost:5173,http://127.0.0.1:5173"
    database_engine()
    print("Local inquiry API: http://127.0.0.1:8000 (credentials: backend/inquiry/.local/admin-credentials.txt)")
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000)


if __name__ == "__main__":
    main()
