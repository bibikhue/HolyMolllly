import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export default function TransitStopList({ stops, disabled, onUpdate, onReorder, onRemove }) {
  const { t } = useTranslation();
  const list = useRef(null);
  const gesture = useRef(null);
  const instructionsId = useId();
  const [preview, setPreview] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const order = preview?.order || stops.map((_, index) => index);

  function clearDrag() {
    const active = gesture.current;
    gesture.current = null;
    setPreview(null);
    if (active && list.current?.hasPointerCapture(active.pointerId)) {
      list.current.releasePointerCapture(active.pointerId);
    }
    return active;
  }

  function startDrag(event, source) {
    if (disabled || stops.length < 2 || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    const active = { source, pointerId: event.pointerId, order: stops.map((_, index) => index) };
    gesture.current = active;
    list.current.setPointerCapture(event.pointerId);
    setPreview(active);
  }

  function moveDrag(event) {
    const active = gesture.current;
    if (!active || event.pointerId !== active.pointerId || disabled) return;
    const rows = [...list.current.children];
    const rectangles = rows.map((row) => row.getBoundingClientRect());
    let target = rectangles.findIndex((rect) => event.clientY >= rect.top && event.clientY <= rect.bottom);
    if (event.clientY < rectangles[0].top) target = 0;
    if (event.clientY > rectangles.at(-1).bottom) target = rectangles.length - 1;
    const current = active.order.indexOf(active.source);
    if (target < 0 || target === current) return;
    const next = [...active.order];
    next.splice(current, 1);
    next.splice(target, 0, active.source);
    const updated = { ...active, order: next };
    gesture.current = updated;
    setPreview(updated);
  }

  function finishDrag(event) {
    if (gesture.current?.pointerId !== event.pointerId) return;
    const active = clearDrag();
    const target = active.order.indexOf(active.source);
    if (!disabled && target !== active.source) {
      onReorder(active.source, target);
      setAnnouncement(t("{{name}}: {{position}}번째로 이동했습니다.", { name: stops[active.source].name, position: target + 1 }));
    }
  }

  function moveWithKeyboard(event, index) {
    if (disabled || gesture.current || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const target = index + (event.key === "ArrowUp" ? -1 : 1);
    if (target < 0 || target >= stops.length) return;
    onReorder(index, target);
    setAnnouncement(t("{{name}}: {{position}}번째로 이동했습니다.", { name: stops[index].name, position: target + 1 }));
  }

  return <>
    <p className="transit-stop-editor__sr-only" id={instructionsId}>{t("손잡이를 드래그하거나 방향키 위·아래로 순서를 변경하세요. Escape로 드래그를 취소합니다.")}</p>
    <ol ref={list} className="itinerary-stop-list" aria-label={t("경유지 목록")}
      onPointerMove={moveDrag} onPointerUp={finishDrag} onPointerCancel={clearDrag} onLostPointerCapture={clearDrag}
      onKeyDown={(event) => { if (event.key === "Escape" && gesture.current) { event.preventDefault(); clearDrag(); } }}>
      {order.map((index) => {
        const stop = stops[index];
        return <li className={`transit-stop-editor${preview?.source === index ? " is-dragging" : ""}`} key={stop.client_id ?? index}>
          <button type="button" className="transit-stop-editor__handle" aria-label={t("{{name}} 순서 변경", { name: stop.name })} aria-describedby={instructionsId}
            disabled={disabled || stops.length < 2} onPointerDown={(event) => startDrag(event, index)} onKeyDown={(event) => moveWithKeyboard(event, index)}>
            <svg width="16" height="22" viewBox="0 0 16 22" fill="currentColor" aria-hidden="true">
              {[5, 11, 17].flatMap((y) => [5, 11].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}
            </svg>
          </button>
          <label className="transit-stop-editor__location"><span>{t("경유지 이름")}</span><input type="text" value={stop.name} onChange={(event) => onUpdate(index, "name", event.target.value)} maxLength={120} disabled={disabled} /></label>
          <label className="transit-stop-editor__location"><span>{t("주소")}</span><input type="text" value={stop.address || ""} onChange={(event) => onUpdate(index, "address", event.target.value)} placeholder={t("주소를 입력하면 위치를 다시 검색합니다.")} maxLength={300} disabled={disabled} /></label>
          <label className="transit-stop-editor__duration"><span>{t("체류 분")}</span><input type="number" min="5" max="1440" step="5" value={stop.visit_minutes || 30} onChange={(event) => onUpdate(index, "visit_minutes", event.target.value)} disabled={disabled} /></label>
          <button type="button" className="itinerary-link-button" onClick={() => onRemove(index)} disabled={disabled}>{t("삭제")}</button>
        </li>;
      })}
    </ol>
    <p className="transit-stop-editor__sr-only" role="status">{announcement}</p>
  </>;
}
