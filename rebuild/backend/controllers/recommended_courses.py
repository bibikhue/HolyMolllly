from fastapi import HTTPException
from pydantic import BaseModel, Field

from controllers.errors import handle_service_error
from services import recommended_courses


class RecommendationRequest(BaseModel):
    question: str = Field(min_length=2, max_length=1000)
    district: str = Field(default="", max_length=30)
    theme: str = Field(default="", max_length=30)
    limit: int = Field(default=5, ge=1, le=10)
    language: str = Field(default="ko", pattern="^(ko|en|ja|zh-CN|zh-TW)$")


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
        )
    except ValueError as error:
        if len(error.args) == 2 and isinstance(error.args[0], int):
            code, message = error.args
            raise HTTPException(status_code=code, detail=message) from error
        raise
