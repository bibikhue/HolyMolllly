import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FAQ_CATEGORIES } from "../../constants/faq.js";
import { PATHS } from "../../constants/paths.js";
import FAQFeedback from "./FAQFeedback.jsx";
import FAQInquiry from "./FAQInquiry.jsx";
import "./FAQ.css";

function FAQ() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(FAQ_CATEGORIES[0].id);
  const [openQuestion, setOpenQuestion] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const normalize = (text) => text.normalize("NFC").toLocaleLowerCase();
  const normalizedSearch = normalize(searchTerm);
  const visibleCategories = FAQ_CATEGORIES.filter(({ id }) => searchTerm ? id !== "featured" : id === category);
  const sections = visibleCategories.flatMap(({ sections: categorySections }) => categorySections.map((section) => ({
    ...section,
    questions: section.questions.filter(({ question, answer }) => !normalizedSearch ||
      normalize(t(question)).includes(normalizedSearch) || normalize(t(answer)).includes(normalizedSearch)),
  }))).filter(({ questions }) => questions.length > 0);
  const resultCount = sections.reduce((total, { questions }) => total + questions.length, 0);

  function resetSearch() {
    setSearchInput("");
    setSearchTerm("");
    setOpenQuestion(null);
  }

  if (searchParams.get("view") === "inquiry") return <FAQInquiry />;

  return (
    <article className="faq-page">
      <header className="faq-page__header">
        <span className="faq-page__eyebrow">{t("서비스 이용 안내")}</span>
        <div className="faq-page__title-row">
          <h1>{t("주요 질문 및 답변")}</h1>
          <Link className="faq-page__inquiry-link" to={`${PATHS.FAQ}?view=inquiry`}>{t("1:1 문의하기")} <span aria-hidden="true">↗</span></Link>
        </div>
        <p className="faq-page__description">{t("궁금한 질문을 선택하면 답변을 확인할 수 있습니다.")}</p>
      </header>

      <form className="faq-page__search" role="search" aria-label={t("FAQ 검색")} onSubmit={(event) => {
        event.preventDefault();
        setSearchTerm(searchInput.trim());
        setOpenQuestion(null);
      }}>
        <label htmlFor="faq-search-input">{t("질문·답변 검색")}</label>
        <div className="faq-page__search-controls">
          <input id="faq-search-input" type="search" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder={t("궁금한 내용을 입력하세요")} />
          <button className="faq-page__search-submit" type="submit">{t("검색")}</button>
          <button type="button" onClick={resetSearch}>{t("초기화")}</button>
        </div>
      </form>

      <div className="faq-page__categories" aria-label={t("질문 대상")}>
        {FAQ_CATEGORIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={
              !searchTerm && category === id
                ? "faq-page__category is-active"
                : "faq-page__category"
            }
            aria-pressed={!searchTerm && category === id}
            onClick={() => {
              setCategory(id);
              resetSearch();
            }}
          >
            {t(label)}
          </button>
        ))}
      </div>

      <p className="faq-page__search-status" role="status">{searchTerm ? t("“{{query}}” 검색 결과 {{count}}개 · 모든 분류의 질문과 답변에서 검색했습니다.", { query: searchTerm, count: resultCount }) : ""}</p>

      {sections.length > 0 ? (
        sections.map(({ id, title, questions }) => (
          <section className="faq-page__section" key={id}>
            <h2>{t(title)}</h2>
            <div className="faq-page__list">
              {questions.map(({ id: questionId, question, answer }) => {
                const itemId = `${id}-${questionId}`;
                const isOpen = openQuestion === itemId;

                return (
                  <div className="faq-page__item" key={itemId}>
                    <button
                      type="button"
                      className="faq-page__question"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${itemId}`}
                      onClick={() => setOpenQuestion(isOpen ? null : itemId)}
                    >
                      <span className="faq-page__q">Q</span>
                      <span>{t(question)}</span>
                      <span className="faq-page__toggle" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <div id={`faq-answer-${itemId}`} className="faq-page__answer" hidden={!isOpen}>
                      <p>{t(answer)}</p>
                      <FAQFeedback faqId={questionId} question={question} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))
      ) : (
        <p className="faq-page__empty">{t(searchTerm ? "검색 결과가 없습니다. 다른 검색어를 입력하거나 초기화를 눌러 주세요." : "등록된 질문이 없습니다.")}</p>
      )}
    </article>
  );
}

export default FAQ;
