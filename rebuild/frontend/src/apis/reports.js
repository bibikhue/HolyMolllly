import { adminApi } from "./request.js";

export function getMonthlyReportOptions(signal) {
  return adminApi.get("/reports/monthly/options", { signal });
}

export function createMonthlyReport(payload, signal) {
  return adminApi.post("/reports/monthly", payload, { signal });
}

export function downloadMonthlyReportDocx(report) {
  return adminApi.post("/reports/monthly/docx", report, { responseType: "blob" });
}
