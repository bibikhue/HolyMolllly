import { useEffect, useId, useRef } from "react";
import { useTranslation } from "react-i18next";
import "./ConfirmAutomaticPlan.css";

export default function ConfirmAutomaticPlan({ onYes, onNo }) {
  const { t } = useTranslation();
  const dialog = useRef(null);
  const headingId = useId();
  const noticeId = useId();
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return <dialog ref={dialog} className="confirm-automatic-plan" role="alertdialog" aria-modal="true" aria-labelledby={headingId} aria-describedby={noticeId} onCancel={(event) => { event.preventDefault(); onNo(); }}>
    <p id={headingId}>{t("설정하지 않은 날짜는 자동으로 추천됩니다.")}</p>
    <div id={noticeId} className="confirm-automatic-plan__notice">
      <p>{t("일정의 날짜 수와 검색 상황에 따라 자동 추천에 시간이 다소 소요될 수 있습니다.")}</p>
      <p>{t("추천 중에는 일정 수정과 단계 이동이 제한됩니다. 완료될 때까지 잠시 기다려 주세요.")}</p>
    </div>
    <div className="confirm-automatic-plan__actions">
      <button type="button" className="theme-wizard-back" autoFocus onClick={onNo}>No</button>
      <button type="button" className="course-search__submit" onClick={onYes}>Yes</button>
    </div>
  </dialog>;
}
