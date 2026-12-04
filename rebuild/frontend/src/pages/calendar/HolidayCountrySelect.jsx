import { useTranslation } from "react-i18next";
import "./HolidayCountrySelect.css";

export default function HolidayCountrySelect({ value, onChange }) {
  const { t } = useTranslation();
  return <label className="holiday-country-select">
    <span>{t("공휴일")}</span>
    <select className="holiday-country-select__input" aria-label={t("공휴일 국가")} value={value}
      title={t("전체: 미국·중국·일본·대만 공휴일")} onChange={event => onChange(event.target.value)}>
      {[["ALL", "전체"], ["US", "미국"], ["CN", "중국"], ["JP", "일본"], ["TW", "대만"]].map(([code, label]) =>
        <option key={code} value={code}>{t(label)}</option>)}
    </select>
  </label>;
}
