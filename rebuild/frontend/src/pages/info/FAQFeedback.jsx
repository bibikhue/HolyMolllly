import { useState } from "react";
import { useTranslation } from "react-i18next";
import { loadFaqFeedback, saveFaqFeedback } from "./faqFeedbackStorage.js";

export default function FAQFeedback({ faqId, question }) {
  const { t } = useTranslation();
  const [initial] = useState(() => {
    try {
      return { selection: loadFaqFeedback(faqId), error: "" };
    } catch {
      return { selection: null, error: "저장된 평가를 불러오지 못했습니다." };
    }
  });
  const [selection, setSelection] = useState(initial.selection);
  const [error, setError] = useState(initial.error);
  const [notice, setNotice] = useState("");

  function handleFeedback(value) {
    const next = selection === value ? null : value;
    try {
      saveFaqFeedback(faqId, next);
      setSelection(next);
      setError("");
      setNotice(next === null ? "평가를 취소했습니다." : next === "like" ? "좋아요를 선택했습니다." : "싫어요를 선택했습니다.");
    } catch {
      setNotice("");
      setError("평가를 저장하지 못했습니다. 브라우저의 저장 공간과 설정을 확인해 주세요.");
    }
  }

  return <div className="faq-page__feedback" role="group" aria-label={`${t(question)} · ${t("답변 평가")}`}>
    <span className="faq-page__feedback-label">{t("이 답변이 도움이 되었나요?")}</span>
    <div className="faq-page__feedback-buttons">
      {[["like", "좋아요", "👍"], ["dislike", "싫어요", "👎"]].map(([value, label, icon]) => (
        <button type="button" key={value} aria-pressed={selection === value} onClick={() => handleFeedback(value)}>
          <span aria-hidden="true">{icon}</span> {t(label)} <span>{selection === value ? 1 : 0}</span>
        </button>
      ))}
    </div>
    {notice && <span className="faq-page__feedback-status" role="status">{t(notice)}</span>}
    {error && <span className="faq-page__feedback-error" role="alert">{t(error)}</span>}
  </div>;
}
