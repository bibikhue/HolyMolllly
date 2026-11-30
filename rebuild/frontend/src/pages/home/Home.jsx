import DashboardSummary from "./DashboardSummary.jsx";
import DistrictSpendChart from "./DistrictSpendChart.jsx";
import IndustrySpendSummary from "./IndustrySpendSummary.jsx";
import MonthlyVisitorChart from "./MonthlyVisitorChart.jsx";
import { useDashboardData } from "./useDashboardData.js";
import "./dashboard.css";

export default function Home() {
  const dashboard = useDashboardData();
  return (
    <div className="dashboard-home">
      <header className="dashboard-home__intro">
        <div>
          <p className="dashboard-kicker">BUSAN TOURISM DASHBOARD</p>
          <h1>부산 관광 데이터 한눈에 보기</h1>
        </div>
        <p className="dashboard-home__updated">
          {dashboard.loading
            ? "데이터를 불러오는 중입니다."
            : dashboard.error ||
              `최근 확인 데이터 ${dashboard.latestMonth || dashboard.visitorMonths.at(-1) || "없음"}`}
        </p>
      </header>
      {dashboard.error && (
        <p className="dashboard-card__empty" role="alert">
          {dashboard.error}
        </p>
      )}
      <div className="dashboard-layout" aria-busy={dashboard.loading}>
        <div className="dashboard-sidepanels">
          <DashboardSummary data={dashboard} />
          <IndustrySpendSummary data={dashboard.industrySpend} />
        </div>
        <div className="dashboard-main-panels">
          <MonthlyVisitorChart data={dashboard} />
          <DistrictSpendChart data={dashboard.districtSpend} />
        </div>
      </div>
    </div>
  );
}
