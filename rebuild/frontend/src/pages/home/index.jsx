import DashboardHome from "./Home.jsx";

const HOME_CONTENTS = {
  dashboard: DashboardHome,
};

export default function HomePage({ content = "dashboard" }) {
  const Content = HOME_CONTENTS[content] ?? HOME_CONTENTS.dashboard;
  return <Content />;
}
