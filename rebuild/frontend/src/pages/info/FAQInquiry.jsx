import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PATHS } from "../../constants/paths.js";
import { loadFaqQuestions } from "../../data/faqQuestionStorage.js";
import { faqQuestionSamples } from "../../data/faqQuestionSamples.js";
import FAQQuestions from "./FAQQuestions.jsx";

export default function FAQInquiry() {
  const { t } = useTranslation();
  const [view, setView] = useState("write");
  const [initial] = useState(() => {
    try {
      return { questions: loadFaqQuestions(), error: "" };
    } catch {
      return { questions: [...faqQuestionSamples], error: "브라우저에 저장한 질문을 불러오지 못했습니다. 기본 질문을 표시합니다. 브라우저의 저장 설정을 확인해 주세요." };
    }
  });
  const [questions, setQuestions] = useState(initial.questions);

  function changeView(next) {
    setView(next);
    document.getElementById("faq-inquiry")?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  return <article className="faq-page faq-page--inquiry" id="faq-inquiry" tabIndex={-1}>
    <header className="faq-page__header">
      <span className="faq-page__eyebrow">{t("서비스 이용 안내")}</span>
      <div className="faq-page__title-row">
        <h1>{t("1:1 문의하기")}</h1>
        <Link className="faq-page__inquiry-link" to={PATHS.FAQ}>{t("FAQ로 돌아가기")}</Link>
      </div>
      <p className="faq-page__description">{t(view === "write" ? "궁금한 내용을 작성하고 등록해 주세요." : "등록된 질문을 최신 등록 순서로 확인하세요.")}</p>
    </header>
    <nav className="faq-page__categories" aria-label={t("문의 화면 선택")}>
      {[["write", "문의 작성"], ["list", "문의 내역"]].map(([id, label]) => (
        <button type="button" key={id} className={`faq-page__category${view === id ? " is-active" : ""}`} aria-pressed={view === id} aria-controls={`faq-view-${id}`} onClick={() => changeView(id)}>
          {t(label)}{id === "list" ? ` (${questions.length})` : ""}
        </button>
      ))}
    </nav>
    <FAQQuestions view={view} questions={questions} loadError={initial.error} onQuestionsChange={setQuestions} onRegistered={(nextQuestions) => {
      setQuestions(nextQuestions);
      changeView("list");
      document.getElementById("faq-inquiry")?.focus({ preventScroll: true });
    }} />
  </article>;
}
