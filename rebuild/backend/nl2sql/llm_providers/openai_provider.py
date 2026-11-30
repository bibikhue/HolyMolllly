"""SQL generation adapted from nl2sql-py using the chatbot transport."""


class OpenAIProvider:
    """Generate SQL through the shared Responses API transport."""

    def __init__(self, api_key: str, model: str = "gpt-4o"):
        self.model = model

    def generate_sql(self, question: str, schema_info: str, *, transport, instructions: str) -> str:
        payload = {"model": self.model, "instructions": instructions,
                   "input": f"Schema:\n{schema_info}\nQuestion:\n{question}",
                   "max_output_tokens": 4000, "store": False}
        if self.model.startswith("gpt-6"):
            payload["reasoning"] = {"effort": "low"}
        result = transport(payload)
        if result.get("status") == "incomplete":
            raise ValueError(502, "조회문 생성이 완료되지 않았습니다. 질문 범위를 좁혀 주세요.")
        sql = "\n".join(part.get("text", "") for item in result.get("output", [])
                        for part in item.get("content", []) if part.get("type") == "output_text")
        return sql.strip().removeprefix("```sql").removesuffix("```").strip()
