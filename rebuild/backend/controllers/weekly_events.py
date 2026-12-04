from pydantic import BaseModel, Field

from controllers.errors import handle_service_error
from services.weekly_events_mail import send_test_email
from services import weekly_events as subscriptions


class TestEmailRequest(BaseModel):
    email: str = Field(min_length=3, max_length=254)


def send_test(body: TestEmailRequest):
    return handle_service_error(send_test_email, body.email)


class SubscriptionRequest(TestEmailRequest):
    start_date: str = Field(min_length=10, max_length=10)
    end_date: str | None = Field(default=None, min_length=10, max_length=10)
    categories: list[str] = Field(min_length=0, max_length=3)
    holiday_country: str | None = Field(default=None)
    weekdays: list[int] = Field(min_length=1, max_length=7)
    send_time: str = Field(min_length=5, max_length=5)


def subscribe(body: SubscriptionRequest):
    return handle_service_error(subscriptions.subscribe, body.model_dump())


def unsubscribe(body: TestEmailRequest):
    return handle_service_error(subscriptions.unsubscribe, body.email)
