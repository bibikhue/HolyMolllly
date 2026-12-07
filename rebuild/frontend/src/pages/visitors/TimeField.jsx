import { useRef } from "react";
import "./TimeField.css";

function normalizeTime(value) {
  let text = value.trim();
  if (/^\d{3,4}$/.test(text)) text = `${text.slice(0, -2)}:${text.slice(-2)}`;
  if (/^\d{1,2}$/.test(text)) text += ":00";
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(text);
  return match ? `${match[1].padStart(2, "0")}:${match[2]}` : null;
}

export default function TimeField({ value, onChange, label }) {
  const picker = useRef(null);
  const textInput = useRef(null);

  function openPicker() {
    try {
      picker.current?.showPicker?.();
    } catch {
      // Direct 24-hour input remains available if native pickers are unsupported.
    }
  }

  function commit() {
    const normalized = normalizeTime(textInput.current.value);
    textInput.current.value = normalized || value;
    if (normalized && normalized !== value) onChange(normalized);
  }

  return <div className="time-field">
    <input key={value} ref={textInput} type="text" defaultValue={value} aria-label={label} placeholder="HH:mm" autoComplete="off" maxLength={5} onClick={openPicker} onBlur={commit} onKeyDown={(event) => {
      if (event.key === "Enter") { event.preventDefault(); commit(); }
      if (event.key === "Escape") textInput.current.value = value;
    }} />
    <button type="button" className="time-field__clock" aria-label={label} onClick={openPicker}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></svg>
    </button>
    <input ref={picker} className="time-field__native" type="time" value={value} aria-hidden="true" tabIndex={-1} onChange={(event) => { if (event.target.value) onChange(event.target.value); }} />
  </div>;
}
