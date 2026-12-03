import os
import re
import smtplib
import ssl
from dataclasses import dataclass, field
from email.headerregistry import Address
from email.message import EmailMessage
from email.utils import formatdate, make_msgid
from pathlib import Path


@dataclass(frozen=True)
class SMTPSettings:
    host: str
    port: int
    username: str
    password: str = field(repr=False)
    sender: str
    sender_name: str
    use_tls: bool
    use_ssl: bool
    timeout: float


def validate_email(value):
    value = value.strip()
    if len(value) > 254 or not re.fullmatch(r"[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+", value):
        raise ValueError(400, "올바른 이메일 주소를 입력해 주세요.")
    try:
        address = Address(addr_spec=value)
        value.encode("ascii")
        if not address.username or not address.domain:
            raise ValueError()
    except (ValueError, UnicodeError):
        raise ValueError(400, "올바른 이메일 주소를 입력해 주세요.") from None
    return value


def _read_bool(name, default):
    value = os.getenv(name, default).strip().lower()
    if value not in {"true", "false", "1", "0", "yes", "no"}:
        raise ValueError(503, "SMTP 보안 연결 설정을 확인해 주세요.")
    return value in {"true", "1", "yes"}


def get_smtp_settings():
    # Compose supplies .env.docker through env_file. Local runs use rebuild/.env.
    env_path = Path(__file__).resolve().parents[2] / ".env"
    if env_path.is_file():
        from dotenv import load_dotenv
        load_dotenv(env_path, override=False)
    host = os.getenv("SMTP_HOST", "").strip()
    username = os.getenv("SMTP_USERNAME", "").strip()
    password = os.getenv("SMTP_PASSWORD", "")
    sender = os.getenv("SMTP_FROM_EMAIL", "").strip() or username
    sender_name = os.getenv("SMTP_FROM_NAME", "부산 관광 나침반").strip()
    if not host or not sender or bool(username) != bool(password):
        raise ValueError(503, "SMTP 서버와 발신 계정 설정을 확인해 주세요.")
    try:
        sender = validate_email(sender)
        port = int(os.getenv("SMTP_PORT", "587"))
        timeout = float(os.getenv("SMTP_TIMEOUT", "15"))
        if not 1 <= port <= 65535 or not 1 <= timeout <= 60 or "\r" in sender_name or "\n" in sender_name:
            raise ValueError()
    except (ValueError, OverflowError):
        raise ValueError(503, "SMTP 발신 주소, 포트, 제한 시간 설정을 확인해 주세요.") from None
    use_tls = _read_bool("SMTP_USE_TLS", "true")
    use_ssl = _read_bool("SMTP_USE_SSL", "false")
    if use_tls and use_ssl:
        raise ValueError(503, "SMTP TLS와 SSL은 하나만 사용하도록 설정해 주세요.")
    return SMTPSettings(host, port, username, password, sender, sender_name, use_tls, use_ssl, timeout)


def send_test_email(recipient):
    send_email(recipient, "[부산 관광 나침반] 테스트 메일", (
        "부산 관광 나침반 테스트 메일입니다.\n\n"
        "이 메일은 SMTP 연결과 이메일 수신을 확인하기 위해 발송되었습니다.\n"
        "주간 행사 알림의 정기 구독을 등록한 것은 아닙니다.\n"
    ))
    return {"message": "테스트 메일을 발송했습니다. 받은편지함과 스팸함을 확인해 주세요."}


def send_email(recipient, subject, content):
    recipient = validate_email(recipient)
    settings = get_smtp_settings()
    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = Address(display_name=settings.sender_name, addr_spec=settings.sender)
    message["To"] = recipient
    message["Date"] = formatdate(localtime=False)
    message["Message-ID"] = make_msgid(domain=settings.sender.rsplit("@", 1)[1])
    message.set_content(content)
    context = ssl.create_default_context()
    try:
        if settings.use_ssl:
            client = smtplib.SMTP_SSL(settings.host, settings.port, timeout=settings.timeout, context=context)
        else:
            client = smtplib.SMTP(settings.host, settings.port, timeout=settings.timeout)
        with client as smtp:
            if settings.use_tls:
                smtp.starttls(context=context)
            if settings.username:
                smtp.login(settings.username, settings.password)
            refused = smtp.send_message(message, from_addr=settings.sender, to_addrs=[recipient])
            if refused:
                raise ValueError(502, "메일 서버가 수신 주소를 거절했습니다. 이메일 주소를 확인해 주세요.")
    except smtplib.SMTPAuthenticationError:
        raise ValueError(502, "SMTP 인증에 실패했습니다. 계정과 비밀번호 설정을 확인해 주세요.") from None
    except smtplib.SMTPRecipientsRefused:
        raise ValueError(502, "메일 서버가 수신 주소를 거절했습니다. 이메일 주소를 확인해 주세요.") from None
    except TimeoutError:
        raise ValueError(504, "메일 서버 응답이 지연되고 있습니다. 잠시 후 다시 시도해 주세요.") from None
    except (smtplib.SMTPException, OSError):
        raise ValueError(502, "메일 서버 연결 또는 발송에 실패했습니다. SMTP 설정을 확인해 주세요.") from None
