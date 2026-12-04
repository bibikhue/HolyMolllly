import { useTranslation } from "react-i18next";
import "./PageHeading.css";

export default function PageHeading({ eyebrow, title, description, actions }) {
  const { t } = useTranslation();
  return (
    <header className="page-heading">
      <div className="page-heading__copy">
        <p className="page-heading__eyebrow">{eyebrow}</p>
        <h1 className="page-heading__title">{t(title)}</h1>
        {description && <p className="page-heading__description">{t(description)}</p>}
      </div>
      {actions && <div className="page-heading__actions">{actions}</div>}
    </header>
  );
}
