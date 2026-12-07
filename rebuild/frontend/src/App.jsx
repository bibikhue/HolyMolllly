import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import LoadingSpinner from "./components/LoadingSpinner";
import { PATHS } from "./constants/paths";
import { getCurrentUser, logout } from "./apis/auth";
import useGraphContext from "./components/useGraphContext";
import { AnalysisFiltersContext, initialAnalysisFilters } from "./components/analysisFilters";
import useCurrentLocation from "./components/Map/useCurrentLocation.js";
import WelcomeGuide from "./components/WelcomeGuide.jsx";
import { shouldShowWelcomeGuide } from "./components/welcomeGuideStorage.js";

const Home = lazy(() => import("./pages/home/index.jsx"));
const Chatbot = lazy(() => import("./components/Chatbot.jsx"));
const FAQ = lazy(() => import("./pages/info/FAQ.jsx"));
const About = lazy(() => import("./pages/info/About/index.jsx"));
const AnalysisScope = lazy(() => import("./pages/info/AnalysisScope.jsx"));
const DataSources = lazy(() => import("./pages/info/DataSources.jsx"));
const Admin = lazy(() => import("./pages/admin/index.jsx"));
const CountryStatistics = lazy(() => import("./pages/admin/CountryStatistics.jsx"));
const AdminReport = lazy(() => import("./pages/admin/MonthlyPolicyReport.jsx"));
const AdminForecast = lazy(() => import("./pages/admin/Forecast.jsx"));
const Owners = lazy(() => import("./pages/owners/index.jsx"));
const OwnersStatistics = lazy(() => import("./pages/owners/Statistics.jsx"));
const WeeklyEvents = lazy(() => import("./pages/owners/WeeklyEvents.jsx"));
const Calendar = lazy(() => import("./pages/calendar/Calendar.jsx"));
const Visitors = lazy(() => import("./pages/visitors/index.jsx"));
const VisitorsStays = lazy(() => import("./pages/visitors/Stays.jsx"));
const VisitorsAttractions = lazy(() => import("./pages/visitors/Attractions.jsx"));
const VisitorsRecommendedCourses = lazy(() => import("./pages/visitors/RecommendedCourses.jsx"));

function App() {
  const [isGuideOpen, setIsGuideOpen] = useState(shouldShowWelcomeGuide);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const { location, requestLocation } = useCurrentLocation();
  const [filters, setFilters] = useState(initialAnalysisFilters);
  const filterContext = useMemo(() => ({ filters, setFilters }), [filters]);
  const [graphContext, refreshGraphContext] = useGraphContext();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [loginPurpose, setLoginPurpose] = useState("admin");
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCheckingLogin, setIsCheckingLogin] = useState(!isLoggedIn);
  const openAdminLogin = useCallback((open) => { setLoginPurpose("admin"); setIsLoginOpen(open); }, []);

  useEffect(() => {
    if (isLoggedIn) return;
    let active = true;
    getCurrentUser()
      .then(({ data }) => {
        if (active) { setIsLoggedIn(data?.user?.role === "admin"); setAuthenticatedUser(data?.user ?? null); }
      })
      .catch(() => {
        if (active) { setIsLoggedIn(false); setAuthenticatedUser(null); }
      })
      .finally(() => {
        if (active) setIsCheckingLogin(false);
      });
    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  const handleNavigate = (event, path) => {
    if (!isLoggedIn && path.startsWith(PATHS.ADMIN)) {
      event.preventDefault();
      if (!isCheckingLogin) openAdminLogin(true);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate(PATHS.HOME, { replace: true });
    setIsLoggedIn(false);
    setAuthenticatedUser(null);
    setIsLoginOpen(false);
  };

  return (
    <AnalysisFiltersContext value={filterContext}>
      <Header onNavigate={handleNavigate} isLoggedIn={Boolean(authenticatedUser)} onLogout={handleLogout} />
      <main>
        <Suspense fallback={<LoadingSpinner label={"\uD654\uBA74\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\uC785\uB2C8\uB2E4."} />}>
        <Routes>
          <Route path={PATHS.HOME} element={<Home />} />
          <Route path={PATHS.FAQ} element={<FAQ />} />
          <Route path={PATHS.ABOUT} element={<About />} />
          <Route path={PATHS.ANALYSIS_SCOPE} element={<AnalysisScope />} />
          <Route path={PATHS.DATA_SOURCES} element={<DataSources />} />
          <Route
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isCheckingLogin={isCheckingLogin}
                onRequireLogin={openAdminLogin}
              />
            }
          >
            <Route path={PATHS.ADMIN} element={<Admin />} />
            <Route path={PATHS.ADMIN_COUNTRIES} element={<CountryStatistics />} />
            <Route path={PATHS.ADMIN_REPORT} element={<AdminReport />} />
            <Route path={PATHS.ADMIN_FORECAST} element={<AdminForecast />} />
          </Route>
          <Route path={PATHS.OWNERS} element={<Owners />} />
          <Route path={PATHS.OWNERS_PATTERNS} element={<OwnersStatistics />} />
          <Route path={PATHS.OWNERS_VISIT} element={<Navigate to={PATHS.OWNERS_PATTERNS} replace />} />
          <Route path={PATHS.OWNERS_SALES} element={<Navigate to={`${PATHS.OWNERS_PATTERNS}?metric=sales`} replace />} />
          <Route path={PATHS.OWNERS_WEEKLY_EVENTS} element={<WeeklyEvents />} />
          <Route path={PATHS.CALENDAR} element={<Calendar />} />
          <Route path={PATHS.VISITORS} element={<Visitors />} />
          <Route path={PATHS.VISITORS_STAYS} element={<VisitorsStays currentLocation={location} onRequestLocation={requestLocation} />} />
          <Route
            path={PATHS.VISITORS_ATTRACTIONS}
            element={<VisitorsAttractions currentLocation={location} onRequestLocation={requestLocation} />}
          />
          <Route
            path={PATHS.VISITORS_RECOMMENDED_COURSES}
            element={<VisitorsRecommendedCourses />}
          />
        </Routes>
        </Suspense>
      </main>
      <Footer onOpenGuide={() => { setIsChatbotOpen(false); setIsGuideOpen(true); }} />
      <Suspense fallback={null}>
        <Chatbot isOpen={isChatbotOpen} onOpenChange={setIsChatbotOpen} graphContext={graphContext} refreshGraphContext={refreshGraphContext} isAuthenticated={Boolean(authenticatedUser)} onRequireLogin={() => { setLoginPurpose("planning"); setIsLoginOpen(true); }} />
      </Suspense>
      {isGuideOpen && <WelcomeGuide onDismiss={() => setIsGuideOpen(false)} onOpenChat={() => setIsChatbotOpen(true)} />}
      {isLoginOpen && (
        <Login
          requireAdmin={loginPurpose === "admin"}
          onClose={() => setIsLoginOpen(false)}
          onLogin={(user) => {
            setIsLoggedIn(user?.role === "admin");
            setAuthenticatedUser(user);
            setIsLoginOpen(false);
          }}
        />
      )}
    </AnalysisFiltersContext>
  );
}

export default App;
