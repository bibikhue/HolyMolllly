import os
import smtplib
import sys
import unittest
from pathlib import Path
from unittest.mock import patch


sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services import weekly_events_mail as mail


class WeeklyEventsMailTests(unittest.TestCase):
    def setUp(self):
        self.env = patch.dict(os.environ, {
            "SMTP_HOST": "smtp.example.com", "SMTP_PORT": "587",
            "SMTP_USERNAME": "sender@example.com", "SMTP_PASSWORD": "test-password",
            "SMTP_FROM_EMAIL": "sender@example.com", "SMTP_FROM_NAME": "부산 관광 나침반",
            "SMTP_USE_TLS": "true", "SMTP_USE_SSL": "false", "SMTP_TIMEOUT": "15",
        }, clear=True)
        self.env.start()
        self.addCleanup(self.env.stop)
        self.env_file = patch.object(Path, "is_file", return_value=False)
        self.env_file.start()
        self.addCleanup(self.env_file.stop)
        self.smtp_mock = patch.object(mail.smtplib, "SMTP")
        self.smtp = self.smtp_mock.start()
        self.addCleanup(self.smtp_mock.stop)
        self.ssl_mock = patch.object(mail.smtplib, "SMTP_SSL")
        self.smtp_ssl = self.ssl_mock.start()
        self.addCleanup(self.ssl_mock.stop)
        self.client = self.smtp.return_value.__enter__.return_value
        self.client.send_message.return_value = {}
        self.ssl_client = self.smtp_ssl.return_value.__enter__.return_value
        self.ssl_client.send_message.return_value = {}

    def assert_service_error(self, code, operation):
        with self.assertRaises(ValueError) as caught:
            operation()
        self.assertEqual(caught.exception.args[0], code)
        return str(caught.exception)

    def test_starttls_login_and_single_recipient(self):
        result = mail.send_test_email(" recipient+test@example.org ")
        self.smtp.assert_called_once_with("smtp.example.com", 587, timeout=15)
        self.smtp_ssl.assert_not_called()
        self.client.starttls.assert_called_once()
        self.client.login.assert_called_once_with("sender@example.com", "test-password")
        args, kwargs = self.client.send_message.call_args
        self.assertEqual(str(args[0]["To"]), "recipient+test@example.org")
        self.assertIn("테스트 메일", str(args[0]["Subject"]))
        self.assertIn("정기 구독을 등록한 것은 아닙니다", args[0].get_content())
        self.assertEqual(kwargs, {"from_addr": "sender@example.com", "to_addrs": ["recipient+test@example.org"]})
        self.assertIn("발송했습니다", result["message"])

    def test_implicit_ssl_does_not_starttls(self):
        os.environ.update(SMTP_PORT="465", SMTP_USE_TLS="false", SMTP_USE_SSL="true")
        mail.send_test_email("recipient@example.org")
        self.smtp.assert_not_called()
        self.smtp_ssl.assert_called_once()
        self.ssl_client.starttls.assert_not_called()
        self.ssl_client.send_message.assert_called_once()

    def test_anonymous_relay_does_not_login(self):
        os.environ.update(SMTP_USERNAME="", SMTP_PASSWORD="", SMTP_USE_TLS="false")
        mail.send_test_email("recipient@example.org")
        self.client.login.assert_not_called()
        self.client.starttls.assert_not_called()

    def test_invalid_recipient_never_contacts_smtp(self):
        for address in ["", "bad-address", "a@example.org\r\nBcc: b@example.org", "a@example.org,b@example.org", "a..b@example.org"]:
            with self.subTest(address=address):
                self.assert_service_error(400, lambda: mail.send_test_email(address))
        self.smtp.assert_not_called()
        self.smtp_ssl.assert_not_called()

    def test_missing_configuration(self):
        os.environ["SMTP_HOST"] = ""
        self.assert_service_error(503, lambda: mail.send_test_email("recipient@example.org"))
        self.smtp.assert_not_called()

    def test_invalid_security_and_numeric_configuration(self):
        for settings in [
            {"SMTP_USE_SSL": "true"}, {"SMTP_PORT": "abc"}, {"SMTP_PORT": "0"},
            {"SMTP_TIMEOUT": "nan"}, {"SMTP_TIMEOUT": "120"}, {"SMTP_USE_TLS": "invalid"},
            {"SMTP_PASSWORD": ""}, {"SMTP_FROM_EMAIL": "bad-address"},
            {"SMTP_FROM_NAME": "Name\nBcc: injected@example.org"},
        ]:
            with self.subTest(settings=settings), patch.dict(os.environ, settings):
                self.assert_service_error(503, mail.get_smtp_settings)
        self.smtp.assert_not_called()

    def test_authentication_error_does_not_expose_server_reply(self):
        self.client.login.side_effect = smtplib.SMTPAuthenticationError(535, b"sensitive-server-reply")
        message = self.assert_service_error(502, lambda: mail.send_test_email("recipient@example.org"))
        self.assertNotIn("sensitive-server-reply", message)
        self.assertNotIn("test-password", message)
        self.client.send_message.assert_not_called()

    def test_timeout_and_connection_error(self):
        for error, code in [(TimeoutError(), 504), (OSError("server-details"), 502)]:
            with self.subTest(code=code):
                self.smtp.side_effect = error
                self.assert_service_error(code, lambda: mail.send_test_email("recipient@example.org"))

    def test_recipient_refusal_is_not_reported_as_success(self):
        self.client.send_message.return_value = {"recipient@example.org": (550, b"rejected")}
        self.assert_service_error(502, lambda: mail.send_test_email("recipient@example.org"))

    def test_repeated_sends_have_no_cooldown(self):
        for _ in range(3):
            mail.send_test_email("recipient@example.org")
        self.assertEqual(self.client.send_message.call_count, 3)

    def test_settings_repr_hides_password(self):
        self.assertNotIn("test-password", repr(mail.get_smtp_settings()))


if __name__ == "__main__":
    unittest.main()
