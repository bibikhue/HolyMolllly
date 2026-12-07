import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSelect from "./LanguageSelect.jsx";
import { PATHS } from "../constants/paths.js";
import { rememberWelcomeGuide } from "./welcomeGuideStorage.js";
import "./WelcomeGuide.css";

const STEPS = [
  ["부산 관광 나침반에 오신 것을 환영해요", "관광 데이터부터 여행 정보까지, 필요한 기능을 빠르게 안내해 드릴게요."],
  ["목적에 맞는 메뉴를 골라보세요", "상단 메뉴에서 필요한 정보로 바로 이동할 수 있어요."],
  ["궁금할 땐 오른쪽 아래 챗봇을 열어보세요", "부산 관광 도우미 ‘홀리모올리’에게 관광 정보와 데이터를 물어보세요."],
  ["도움이 필요하면 언제든 다시 찾아오세요", "하단의 ‘이용 가이드’에서 이 안내를 다시 볼 수 있어요."],
];
const MENUS = [
  ["관광 정책 지원", "국가별 방문·소비와 분석 리포트를 살펴봅니다. 관리자 로그인 후 이용할 수 있어요."],
  ["상권 분석 지원", "지역별 방문·소비 패턴과 주간 행사 알림을 확인합니다."],
  ["관광 안내", "숙박·체험 시설과 추천 코스를 찾아봅니다."],
  ["통합 캘린더", "행사와 공휴일, 성수기·비수기를 한곳에서 확인합니다."],
];
const CHAT_FEATURES = [
  ["그래프 해석", "분석 화면에서 ‘그래프 해석’을 선택하고, 보고 있는 그래프에 대해 질문해 보세요."],
  ["데이터 질문", "국가와 기간을 포함해 방문·소비 데이터를 질문할 수 있어요."],
  ["행사 기획 상담", "로그인 후 행사 기획 조건을 상담할 수 있어요."],
];

export default function WelcomeGuide({ onDismiss, onOpenChat }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const lastStep = step === STEPS.length - 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  useEffect(() => { titleRef.current?.focus(); }, [step]);

  function dismiss() {
    rememberWelcomeGuide();
    dialogRef.current.close();
    onDismiss();
  }

  function keepFocusInGuide(event) {
    if (event.key !== "Tab") return;
    const controls = [...dialogRef.current.querySelectorAll("button:not(:disabled), a[href], select:not(:disabled)")];
    const first = controls[0];
    const last = controls.at(-1);
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === titleRef.current)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && (active === last || active === titleRef.current)) {
      event.preventDefault();
      first?.focus();
    }
  }

  return <dialog id="welcome-guide" className="welcome-guide" ref={dialogRef} aria-labelledby="welcome-guide-title" aria-describedby="welcome-guide-description" onKeyDown={keepFocusInGuide} onCancel={(event) => { event.preventDefault(); dismiss(); }}>
    <div className="welcome-guide__header">
      <div className="welcome-guide__topline">
        <span className="welcome-guide__eyebrow">{t("처음 방문하셨나요?")}</span>
        <div className="welcome-guide__utilities">
          <LanguageSelect />
          <button type="button" className="welcome-guide__close" aria-label={t("안내 닫기")} onClick={dismiss}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
      </div>
      <h2 id="welcome-guide-title" ref={titleRef} tabIndex={-1}>{t(STEPS[step][0])}</h2>
      <p id="welcome-guide-description">{t(STEPS[step][1])}</p>
    </div>

    <div className="welcome-guide__content">
      {step === 0 && <div className="welcome-guide__welcome">
        <img src="/mapsosa-chat-mabi.png" alt="" width="112" height="112" />
        <p>{t("필요한 정보를 함께 찾아볼까요?")}</p>
        <ul className="welcome-guide__chips">
          {["방문·소비 데이터", "여행 정보", "관광 도우미"].map((label) => <li key={label}>{t(label)}</li>)}
        </ul>
      </div>}

      {step === 1 && <ul className="welcome-guide__menus">
        {MENUS.map(([title, description], index) => <li key={title}>
          <span className="welcome-guide__menu-number" aria-hidden="true">{index + 1}</span>
          <div><h3>{t(title)}</h3><p>{t(description)}</p></div>
        </li>)}
      </ul>}

      {step === 2 && <>
        <div className="welcome-guide__chat-preview">
          <img src="/mapsosa-chat-mabi.png" alt="" width="64" height="64" />
          <div><strong>{t("홀리모올리")}</strong><p>{t("오른쪽 아래 아이콘을 눌러 대화를 시작하세요.")}</p></div>
        </div>
        <ul className="welcome-guide__chat-features">
          {CHAT_FEATURES.map(([title, description]) => <li key={title}><h3>{t(title)}</h3><p>{t(description)}</p></li>)}
        </ul>
      </>}

      {step === 3 && <div className="welcome-guide__help">
        <Link to={PATHS.FAQ} onClick={dismiss}><span>{t("자주 묻는 질문은 FAQ에서 확인하세요.")}</span><span aria-hidden="true">→</span></Link>
        <Link to={PATHS.DATA_SOURCES} onClick={dismiss}><span>{t("자료의 출처와 집계 기준도 함께 확인해 보세요.")}</span><span aria-hidden="true">→</span></Link>
        <p>{t("바로 궁금한 점을 물어보고 싶다면 챗봇을 열어보세요.")}</p>
      </div>}
    </div>

    <div className="welcome-guide__bottom">
      <div className="welcome-guide__progress" role="progressbar" aria-label={t("안내 진행 단계")} aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
        <span className="welcome-guide__counter" aria-hidden="true">{step + 1} / {STEPS.length}</span>
        {STEPS.map((_, index) => <span key={index} className={`welcome-guide__segment${index <= step ? " is-active" : ""}`} aria-hidden="true" />)}
      </div>
      <div className="welcome-guide__actions">
        <button type="button" className="welcome-guide__skip" onClick={dismiss}>{t("건너뛰기")}</button>
        <div className="welcome-guide__navigation">
          {step > 0 && <button type="button" className="welcome-guide__secondary" onClick={() => setStep(step - 1)}>{t("이전")}</button>}
          {lastStep && <button type="button" className="welcome-guide__secondary" onClick={() => { dismiss(); onOpenChat(); }}>{t("챗봇 열어보기")}</button>}
          <button type="button" className="welcome-guide__primary" onClick={() => lastStep ? dismiss() : setStep(step + 1)}>
            {t(lastStep ? "사이트 둘러보기" : step === 0 ? "안내 시작" : "다음")}{!lastStep && <span aria-hidden="true">→</span>}
          </button>
        </div>
      </div>
    </div>
  </dialog>;
}
