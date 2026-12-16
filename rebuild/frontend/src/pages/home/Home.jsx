import DashboardSummary from "./DashboardSummary.jsx";
import DistrictSpendChart from "./DistrictSpendChart.jsx";
import IndustrySpendSummary from "./IndustrySpendSummary.jsx";
import MonthlyVisitorChart from "./MonthlyVisitorChart.jsx";
import { useDashboardData } from "./useDashboardData.js";
import { lazy, Suspense } from "react";
import "./dashboard.css";

const HomeCharacter = lazy(() => import("./HomeCharacter.jsx"));

export default function Home() {
  const dashboard = useDashboardData();
  return (
    <div className="dashboard-home">
      <header className="dashboard-home__intro">
        <div>
          <p className="dashboard-kicker">BUSAN TOURISM</p>
          <h1>부산 관광 데이터 한눈에 보기</h1>
        </div>
      </header>
      {dashboard.error && (
        <p className="dashboard-card__empty" role="alert">
          {dashboard.error}
        </p>
      )}
      <p className="dashboard-loading-status" role="status">{dashboard.loading ? "관광 데이터를 불러오는 중입니다." : ""}</p>
      <div className="dashboard-layout" aria-busy={dashboard.loading}>
        <div className="dashboard-sidepanels">
          <DashboardSummary data={dashboard} />
          <IndustrySpendSummary data={dashboard.industrySpend} month={dashboard.latestMonth} loading={dashboard.loading} />
        </div>
        <div className="dashboard-main-panels">
          <MonthlyVisitorChart data={dashboard} />
          <DistrictSpendChart data={dashboard.districtSpend} month={dashboard.latestMonth} loading={dashboard.loading} />
        </div>
      </div>
      <div className="dashboard-home__character">
        <Suspense fallback={<div className="home-character__loading" role="status">캐릭터를 불러오는 중입니다.</div>}>
          <HomeCharacter />
        </Suspense>
      </div>
    </div>
  );
}
