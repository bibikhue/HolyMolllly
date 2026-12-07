import test from "node:test";
import assert from "node:assert/strict";
import { getMonthlyVisitorStats } from "../src/pages/calendar/visitorTrendData.js";

const row = (base_ym, tourist_cnt, country_nm = "일본") => ({ base_ym, tourist_cnt, country_nm });

test("전체는 국가별 평균이 아니라 연월별 합계를 먼저 구한다", () => {
  const [january] = getMonthlyVisitorStats([
    row("2022-01", 10000), row("2022-01", 20000, "대만"),
    row("2023-01", 100), row("2023-01", 200, "대만"),
    row("2024-01", 200), row("2024-01", 400, "대만"),
  ]);
  assert.equal(january.value, 450);
  assert.equal(january.standardDeviation, 150);
  assert.equal(january.yearOverYearChange, 300);
  assert.equal(january.deviationPercent, 100);
});

test("동월 평균과 표준편차에서 2022년 이전 값과 다른 달을 제외한다", () => {
  const [january] = getMonthlyVisitorStats([
    row("2021-01", 1), row("2022-01", 2),
    row("2023-01", 100), row("2024-01", 200),
    row("2024-02", 999999),
  ]);
  assert.equal(january.value, 150);
  assert.equal(january.standardDeviation, 50);
});

test("2023년 전년 대비에는 2022년을 비교 기준으로 쓸 수 있다", () => {
  const december = getMonthlyVisitorStats([row("2022-12", 100), row("2023-12", 120)])[11];
  assert.equal(december.value, 120);
  assert.equal(december.standardDeviation, 0);
  assert.equal(december.deviationPercent, 20);
});

test("없는 연도를 0으로 채우지 않으며 단일 국가도 같은 식으로 계산한다", () => {
  const [january] = getMonthlyVisitorStats([row("2023-01", 100), row("2025-01", 300)]);
  assert.equal(january.value, 200);
  assert.equal(january.standardDeviation, 100);
  assert.equal(january.deviationPercent, null);
});

test("실제 0은 포함하고 null과 잘못된 수치는 제외한다", () => {
  const [january] = getMonthlyVisitorStats([
    row("2023-01", 0), row("2024-01", "100"), row("2025-01", null), row("2026-01", "invalid"),
  ]);
  assert.equal(january.value, 50);
  assert.equal(january.standardDeviation, 50);
  assert.equal(january.deviationPercent, null);
});

test("2023년 이후 자료가 없는 달은 0 대신 자료 없음으로 남긴다", () => {
  const months = getMonthlyVisitorStats([row("2022-01", 100)]);
  assert.equal(months.length, 12);
  for (const month of months) {
    assert.equal(month.value, null);
    assert.equal(month.standardDeviation, null);
    assert.equal(month.deviationPercent, null);
  }
});
