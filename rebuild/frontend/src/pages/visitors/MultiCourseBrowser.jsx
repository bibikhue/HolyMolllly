import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./MultiCourseBrowser.css";

function PlaceSequence({ course, renderPlace }) {
  const { t } = useTranslation();
  const list = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  function updateEdges() {
    const element = list.current;
    if (element) setEdges({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
  }

  useEffect(() => {
    const element = list.current;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function move(direction) {
    const element = list.current;
    const distance = element.firstElementChild?.getBoundingClientRect().width || element.clientWidth;
    element.scrollBy({ left: direction * (distance + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <div className="multi-course-sequence">
    <div className="multi-course-sequence__heading">
      <div className="multi-course-sequence__controls">
        <button type="button" aria-label={t("이전 장소")} disabled={edges.start} onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
        <button type="button" aria-label={t("다음 장소")} disabled={edges.end} onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
      </div>
    </div>
    <ol className="multi-course-sequence__places" ref={list} onScroll={updateEdges} aria-label={t("일정 순서별 장소")}>
      {course.place_items.map((place, index) => renderPlace(course, place, index))}
    </ol>
  </div>;
}

export default function MultiCourseBrowser({ courses, selectedId, onSelect, renderPlace, onAdd, canAdd, dayNumber }) {
  const { t } = useTranslation();
  const course = courses.find((item) => item.id === selectedId) || courses[0];
  if (!course) return null;

  return <div className="multi-course-browser">
    {courses.length > 1 && <div className="multi-course-browser__choices" role="group" aria-label={t("복합 코스 목록")}>
      {courses.map((item) => <button key={item.id} type="button" aria-pressed={item.id === course.id} onClick={() => onSelect(item.id)}>{item.title}</button>)}
    </div>}
    <div className="multi-course-browser__heading">
      <div className="course-card__tags"><span>{course.district}</span><span>{course.theme}</span></div>
      <div className="multi-course-browser__title-row"><h3>{course.title}</h3><p>{t("관광지 {{count}}곳", { count: course.place_items.length })}</p></div>
    </div>
    <PlaceSequence key={course.id} course={course} renderPlace={renderPlace} />
    <div className="course-card__route-action"><button type="button" disabled={!canAdd(course)} onClick={() => onAdd(course)}>{t("{{count}}일차 경유지로 추가", { count: dayNumber })}</button></div>
  </div>;
}
