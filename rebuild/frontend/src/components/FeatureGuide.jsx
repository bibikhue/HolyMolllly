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

// Visible content bounds: left, top, width, height, source width, source height.
// New recordings already contain the full viewport without black bars.
const ART_BOUNDS = {
  "00_관광정책지원_방문_소비.gif": [0, 0, 1570, 1009, 1570, 1009],
  "01_관광정책지원_국가별특성.gif": [0, 0, 1570, 1009, 1570, 1009],
  "03_상권분석지원_방문_및_소비.gif": [0, 0, 1570, 1009, 1570, 1009],
  "04_상권분석지원_주간행사.gif": [0, 0, 1570, 1009, 1570, 1009],
  "05_관광안내_숙박시설.gif": [0, 0, 1570, 1009, 1570, 1009],
  "06_관광안내_체험형시설.gif": [0, 0, 1570, 1009, 1570, 1009],
  "02_리포트.gif": [0, 0, 1552, 1110, 1552, 1110],
  "추천코스.gif": [0, 31, 400, 339],
  "07_추천코스.webp": [0, 0, 1552, 1110, 1552, 1110],
};

function GuideArtwork({ src, alt = "", loading, children }) {
  const bounds = ART_BOUNDS[src.split("/").at(-1)];
  if (!bounds) return <span className="feature-guide__artwork feature-guide__artwork--natural"><img src={src} alt={alt} loading={loading} />{children}</span>;
  const [left, top, width, height, imageWidth = 400, imageHeight = imageWidth] = bounds;
  return <span className="feature-guide__artwork" style={{
    "--guide-crop-ratio": width / height,
    "--guide-image-left": `${-left / width * 100}%`,
    "--guide-image-top": `${-top / height * 100}%`,
    "--guide-image-width": `${imageWidth / width * 100}%`,
    "--guide-image-height": `${imageHeight / height * 100}%`,
  }}><span className="feature-guide__artwork-crop"><img src={src} alt={alt} loading={loading} /></span>{children}</span>;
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
            <GuideArtwork src={item.art} loading="lazy">
              <span className="feature-guide__zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M7 10h6M10 7v6" /></svg>{t("크게 보기")}</span>
            </GuideArtwork>
          </button>}
          {!item.art && item.visual === "forecast" && <div className="feature-guide__preview feature-guide__illustration" aria-hidden="true" />}
          <footer className="feature-guide__card-footer">
            {item.highlights?.length > 0 && <ul className="feature-guide__highlights" aria-label={t("핵심 기능")}>
              {item.highlights.map((highlight) => <li key={highlight}>{t(highlight)}</li>)}
            </ul>}
            {item.to ? <Link className="feature-guide__action" to={item.to}>{t("바로보기")} <span aria-hidden="true">→</span></Link> : <span className="feature-guide__action feature-guide__action--pending">{t("준비 중")}</span>}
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
