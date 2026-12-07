from fastapi import HTTPException
from typing import Literal

from pydantic import BaseModel, Field

from controllers.errors import handle_service_error
from services import recommended_courses


class RecommendationRequest(BaseModel):
    question: str = Field(min_length=2, max_length=1000)
    travel_date: str | None = Field(default=None, pattern=r"^\d{4}-\d{2}-\d{2}$")
    district: str = Field(default="", max_length=30)
    theme: str = Field(default="", max_length=30)
    limit: int = Field(default=5, ge=1, le=10)
    single_limit: int | None = Field(default=None, ge=1, le=30)
    multi_limit: int | None = Field(default=None, ge=1, le=20)
    include_context: bool = True
    exclude_course_ids: list[str] = Field(default_factory=list, max_length=5000)
    language: str = Field(default="ko", pattern="^(ko|en|ja|zh-CN|zh-TW)$")


class PlaceDetailsRequest(BaseModel):
    place_names: list[str] = Field(min_length=1, max_length=1000)


def get_place_details(payload: PlaceDetailsRequest):
    return handle_service_error(recommended_courses.get_place_details, payload.place_names)


class RouteLocation(BaseModel):
    name: str = Field(default="", max_length=120)
    address: str = Field(default="", max_length=300)
    latitude: float | None = Field(default=None, ge=33, le=39)
    longitude: float | None = Field(default=None, ge=124, le=132)


class Waypoint(RouteLocation):
    visit_minutes: int = Field(default=0, ge=0, le=1440)


class ItineraryDay(BaseModel):
    date: str = Field(min_length=10, max_length=10)
    service_day: Literal["평일", "토요일", "일요일", "공휴일"]
    start_time: str = Field(pattern=r"^([01][0-9]|2[0-3]):[0-5][0-9]$")
    arrival_by: str = Field(pattern=r"^([01][0-9]|2[0-3]):[0-5][0-9]$")
    start: RouteLocation
    end: RouteLocation
    stops: list[Waypoint] = Field(default_factory=list, max_length=8)


class WalkBand(BaseModel):
    max_distance_m: int | None = Field(default=None, ge=0, le=100000)
    minutes: int = Field(ge=0, le=240)


class ItineraryRequest(BaseModel):
    days: list[ItineraryDay] = Field(min_length=1, max_length=7)
    walk_bands: list[WalkBand] = Field(min_length=1, max_length=12)


def get_options():
    return handle_service_error(recommended_courses.get_options)


def search(payload: RecommendationRequest):
    try:
        return recommended_courses.search(
            question=payload.question.strip(),
            district=payload.district.strip(),
            theme=payload.theme.strip(),
            limit=payload.limit,
            language=payload.language,
            travel_date=payload.travel_date,
            exclude_course_ids=payload.exclude_course_ids,
            single_limit=payload.single_limit,
            multi_limit=payload.multi_limit,
            include_context=payload.include_context,
        )
    except ValueError as error:
        if len(error.args) == 2 and isinstance(error.args[0], int):
            code, message = error.args
            raise HTTPException(status_code=code, detail=message) from error
        raise


def plan(payload: ItineraryRequest):
    try:
        return recommended_courses.plan_itinerary(
            days=[day.model_dump() for day in payload.days],
            walk_bands=[band.model_dump() for band in payload.walk_bands],
        )
    except ValueError as error:
        if len(error.args) == 2 and isinstance(error.args[0], int):
            code, message = error.args
            raise HTTPException(status_code=code, detail=message) from error
        raise
