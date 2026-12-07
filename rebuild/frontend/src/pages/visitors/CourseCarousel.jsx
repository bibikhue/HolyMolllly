import { Children, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./CourseCarousel.css";

export default function CourseCarousel({ children }) {
  const { t } = useTranslation();
  const cards = Children.toArray(children);
  const count = cards.length;
  const [position, setPosition] = useState(count > 1 ? 1 : 0);
  const [skipTransition, setSkipTransition] = useState(false);
  const moving = useRef(false);
  const slides = count > 1 ? [cards[count - 1], ...cards, cards[0]] : cards;
  const activeIndex = count > 1 ? (position - 1 + count) % count : 0;

  function move(direction) {
    if (count < 2 || moving.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSkipTransition(true);
      setPosition((current) => ((current - 1 + direction + count) % count) + 1);
      return;
    }
    moving.current = true;
    setSkipTransition(false);
    setPosition((current) => current + direction);
  }

  function finishMove(event) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    moving.current = false;
    if (position === 0 || position === count + 1) {
      setSkipTransition(true);
      setPosition(position === 0 ? count : 1);
    }
  }

  return (
    <div className={`course-carousel${count === 1 ? " course-carousel--single" : ""}`} role="region" aria-roledescription={t("슬라이드")} aria-label={t("추천 코스")}>
      <div className="course-carousel__viewport">
        <div className={`course-carousel__track${skipTransition ? " is-resetting" : ""}`} style={{ "--slide-index": position }} onTransitionEnd={finishMove}>
          {slides.map((card, index) => <div className={`course-carousel__slide${index === position ? " is-current" : ""}`} key={index} aria-hidden={index !== position} inert={index !== position}>
            {card}
          </div>)}
        </div>
      </div>
      {count > 1 && <>
        <button type="button" className="course-carousel__arrow course-carousel__arrow--previous" aria-label={t("이전 코스")} onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
        <button type="button" className="course-carousel__arrow course-carousel__arrow--next" aria-label={t("다음 코스")} onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
        <p className="course-carousel__position" aria-live="polite" aria-atomic="true"><strong>{activeIndex + 1}</strong><span aria-hidden="true">/</span><span>{count}</span></p>
      </>}
    </div>
  );
}
