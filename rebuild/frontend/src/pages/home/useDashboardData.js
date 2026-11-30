import { useEffect, useMemo, useState } from "react";
import { getMonthlyVisitsByCountry, getVisitsByCountry } from "../../apis/admin.js";
import { getSalesOverview } from "../../apis/owners.js";

const initialState = { summary: null, monthly: null, sales: null, loading: true, error: "" };

export function useDashboardData() {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      getVisitsByCountry({}, controller.signal),
      getMonthlyVisitsByCountry({}, controller.signal),
    ])
      .then(async ([summaryResponse, monthlyResponse]) => {
        const summary = summaryResponse.data;
        const monthly = monthlyResponse.data;
        const endYm = summary.end_ym || monthly.end_ym;
        const startYm = summary.start_ym || monthly.start_ym;
        const salesResponse = startYm && endYm
          ? await getSalesOverview({ start_ym: startYm, end_ym: endYm }, controller.signal)
          : null;
        if (!controller.signal.aborted) {
          setState({ summary, monthly, sales: salesResponse?.data ?? null, loading: false, error: "" });
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setState({ ...initialState, loading: false, error: error.response?.data?.message || "대시보드 데이터를 불러오지 못했습니다." });
      });
    return () => controller.abort();
  }, []);

  return useMemo(() => {
    const countries = [...(state.summary?.data ?? [])]
      .filter((row) => row.country_nm !== "기타")
      .sort((a, b) => Number(b.tourist_cnt) - Number(a.tourist_cnt));
    const monthlyRows = state.monthly?.data ?? [];
    const months = [...new Set(monthlyRows.map((row) => row.base_ym))].sort().slice(-12);
    const monthlyTotals = months.map((month) => monthlyRows
      .filter((row) => row.base_ym === month)
      .reduce((sum, row) => sum + Number(row.tourist_cnt || 0), 0));
    const annualVisitorTotal = monthlyTotals.length
      ? monthlyTotals.reduce((total, monthlyCount) => total + monthlyCount, 0)
      : null;
    const salesRows = state.sales?.data ?? [];
    const latestMonth = [...new Set(salesRows.map((row) => row.base_ym))].sort().at(-1);
    const latestSales = salesRows.filter((row) => row.base_ym === latestMonth);
    const districtTotals = new Map();
    const industryTotals = new Map();
    for (const row of latestSales) {
      const amount = Number(row.sales_amt || 0);
      districtTotals.set(row.sgg_nm, (districtTotals.get(row.sgg_nm) ?? 0) + amount);
      industryTotals.set(row.industry_nm, (industryTotals.get(row.industry_nm) ?? 0) + amount);
    }

    return {
      ...state,
      countries,
      latestMonth,
      annualVisitorTotal,
      visitorMonths: months,
      visitorValues: monthlyTotals,
      districtSpend: [...districtTotals].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 16),
      industrySpend: [...industryTotals].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value),
      latestSalesTotal: latestSales.length ? latestSales.reduce((sum, row) => sum + Number(row.sales_amt || 0), 0) : null,
    };
  }, [state]);
}
