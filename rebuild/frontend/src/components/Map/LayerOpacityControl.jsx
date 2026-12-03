import { useId } from "react";
import { useTranslation } from "react-i18next";
import "./LayerOpacityControl.css";

export default function LayerOpacityControl({ value, onChange }) {
  const id = useId();
  const { t } = useTranslation();
  return <div className="map-layer-opacity">
    <div className="map-layer-opacity__heading"><label htmlFor={id}>{t("레이어 불투명도")}</label><output htmlFor={id}>{value}%</output></div>
    <input id={id} type="range" min="0" max="100" step="5" value={value} onChange={(event) => onChange(Number(event.target.value))} aria-valuetext={`${value}%`} />
    <div className="map-layer-opacity__scale"><span>{t("투명")}</span><span>{t("불투명")}</span></div>
  </div>;
}
