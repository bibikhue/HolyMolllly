import { useLayoutEffect, useRef } from "react";

function centerNumber(text) {
  const bounds = text.getBBox();
  text.setAttribute("transform", `translate(${12.5 - bounds.x - bounds.width / 2}, ${12.5 - bounds.y - bounds.height / 2})`);
}

export default function CalendarDateNumber({ day }) {
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const text = textRef.current;
    let active = true;
    const update = () => { if (active) centerNumber(text); };
    update();
    // Recenter when responsive font sizes or loaded fonts change the glyph bounds.
    const observer = new ResizeObserver(update);
    observer.observe(text);
    document.fonts.ready.then(update);
    return () => { active = false; observer.disconnect(); };
  }, [day]);

  return <span className="calendar-grid__date">
    <svg className="calendar-grid__number" viewBox="0 0 25 25" role="img" aria-label={`${day}일`}>
      <text ref={textRef} x="0" y="0">{day}</text>
    </svg>
  </span>;
}
