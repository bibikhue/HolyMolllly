import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import PageHeading from "./PageHeading";
import "./FeatureGuide.css";

const EYEBROWS = {
  policy: "BUSAN TOURISM POLICY",
  owners: "BUSAN BUSINESS INSIGHTS",
  visitors: "BUSAN TRAVEL GUIDE",
};

// Visible content bounds in the 400 × 400 GIFs, excluding recorded black bars.
const ART_BOUNDS = {
  "국가방문소비.gif": [0, 60, 400, 280],
  "국가유형화.gif": [0, 63, 400, 274],
  "분석리포트V4.gif": [2, 71, 396, 258],
  "방문패턴분석.gif": [0, 71, 400, 258],
  "교통숙박시설.gif": [0, 46, 400, 308],
  "관광지및체험시설.gif": [0, 58, 400, 285],
  "추천코스.gif": [0, 31, 400, 339],
};

function GuideArtwork({ src, alt = "", loading }) {
  const bounds = ART_BOUNDS[src.split("/").at(-1)];
  if (!bounds) return <img src={src} alt={alt} loading={loading} />;
  const [left, top, width, height] = bounds;
  return <span className="feature-guide__artwork" style={{
    "--guide-crop-ratio": width / height,
    "--guide-image-left": `${-left / width * 100}%`,
    "--guide-image-top": `${-top / height * 100}%`,
    "--guide-image-width": `${400 / width * 100}%`,
    "--guide-image-height": `${400 / height * 100}%`,
  }}><img src={src} alt={alt} loading={loading} /></span>;
}

export default function FeatureGuide({ title, description, items, variant = "" }) {
  const { t } = useTranslation();
  const [preview, setPreview] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (preview && !dialogRef.current.open) dialogRef.current.showModal();
  }, [preview]);

  return <section className={`feature-guide${variant ? ` feature-guide--${variant}` : ""}`}>
    <div className="feature-guide__inner">
      <PageHeading eyebrow={EYEBROWS[variant] || "BUSAN TOURISM"} title={title} description={description} />
      <ul className="feature-guide__list">{items.map((item) => {
        const content = <div className="feature-guide__copy"><h2>{t(item.title)}</h2><p>{t(item.description)}</p></div>;
        return <li className={item.visual ? `feature-guide__item--${item.visual}` : undefined} key={item.title}>
          {item.to ? <Link className="feature-guide__card-heading" to={item.to}>{content}</Link> : <div className="feature-guide__card-heading">{content}</div>}
          {item.art && <button type="button" className="feature-guide__preview" aria-label={`${t(item.title)} · ${t("크게 보기")}`} aria-haspopup="dialog" onClick={() => setPreview(item)}>
            <GuideArtwork src={item.art} loading="lazy" />
            <span className="feature-guide__zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M7 10h6M10 7v6" /></svg>{t("크게 보기")}</span>
          </button>}
          {!item.art && item.visual === "forecast" && <div className="feature-guide__preview feature-guide__illustration">
            <div className="feature-guide__simulation-inputs"><span>{t("국가")}</span><span>{t("기준월")}</span><span>{t("조건 설정")}</span></div>
            <svg className="feature-guide__simulation-icon" viewBox="0 0 200 100" fill="none" aria-hidden="true">
              <path d="M16 16v68h168M16 58h168M16 32h168" stroke="#e2e9f0" strokeWidth="1.5" />
              <path d="m22 70 34-13 35 8 35-26" stroke="#859eaf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m126 39 25-10 27-13" stroke="#247bc1" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 6" />
              <circle cx="126" cy="39" r="4" fill="#247bc1" />
              <path d="m167 16 11 0 0 11" stroke="#247bc1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p>{t("조건별 수요 변화 살펴보기")}</p>
          </div>}
          <footer className="feature-guide__card-footer">
            {item.highlights?.length > 0 && <ul className="feature-guide__highlights" aria-label={t("핵심 기능")}>
              {item.highlights.map((highlight) => <li key={highlight}>{t(highlight)}</li>)}
            </ul>}
            {item.to ? <Link className="feature-guide__action" to={item.to}>{t("보기")} <span aria-hidden="true">{variant === "visitors" ? "→" : "↗"}</span></Link> : <span className="feature-guide__action feature-guide__action--pending">{t("준비 중")}</span>}
          </footer>
        </li>;
      })}</ul>
    </div>
    <dialog className="feature-guide__dialog" ref={dialogRef} aria-labelledby="feature-guide-preview-title" onClose={() => setPreview(null)} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close(); }}>
      {preview && <div className="feature-guide__dialog-content">
        <header className="feature-guide__dialog-header">
          <h2 id="feature-guide-preview-title">{t(preview.title)} <span>{t("화면 미리보기")}</span></h2>
          <button type="button" className="feature-guide__dialog-close" aria-label={t("미리보기 닫기")} onClick={() => dialogRef.current.close()}><span aria-hidden="true">×</span></button>
        </header>
        <div className="feature-guide__dialog-media"><GuideArtwork src={preview.art} alt={t(preview.title)} /></div>
      </div>}
    </dialog>
  </section>;
}
