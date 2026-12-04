import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PageHeading from "./PageHeading";
import "./FeatureGuide.css";

const EYEBROWS = {
  policy: "BUSAN TOURISM POLICY",
  owners: "BUSAN BUSINESS INSIGHTS",
  visitors: "BUSAN TRAVEL GUIDE",
};

export default function FeatureGuide({ title, description, items, variant = "" }) {
  const { t } = useTranslation();
  return <section className={`feature-guide${variant ? ` feature-guide--${variant}` : ""}`}>
    <div className="feature-guide__inner">
      <PageHeading eyebrow={EYEBROWS[variant] || "BUSAN TOURISM"} title={title} description={description} />
      <ul className="feature-guide__list">{items.map((item) => {
        const content = <><div className="feature-guide__copy"><h2>{t(item.title)}</h2><p>{t(item.description)}</p></div><span className="feature-guide__action">{item.to ? <>{t("보기")} <span aria-hidden="true">↗</span></> : t("준비 중")}</span></>;
        return <li className={item.visual ? `feature-guide__item--${item.visual}` : undefined} style={item.art ? { "--guide-art": `url("${item.art}")`, ...(item.artAspectRatio && { "--guide-art-ratio": item.artAspectRatio }) } : undefined} key={item.title}>{item.to ? <Link to={item.to}>{content}</Link> : <div className="feature-guide__pending">{content}</div>}</li>;
      })}</ul>
    </div>
  </section>;
}
