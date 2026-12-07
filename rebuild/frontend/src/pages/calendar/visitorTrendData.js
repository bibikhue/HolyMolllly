const STATISTICS_START_YEAR = 2023;
export const VISITOR_STATISTICS_START_MONTH = `${STATISTICS_START_YEAR}-01`;

export function average(values) {
  if (!values.length) return null;
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function standardDeviation(values) {
  const mean = average(values);
  if (mean === null) return null;
  return Math.sqrt(average(values.map((value) => (value - mean) ** 2)));
}

export function getMonthlyVisitorStats(rows) {
  // The unfiltered API returns one row per country and month. Sum countries
  // first so the mean and deviation describe monthly totals across years.
  const monthlyTotals = new Map();
  for (const row of rows) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(row.base_ym) || row.tourist_cnt == null) continue;
    const count = Number(row.tourist_cnt);
    if (!Number.isFinite(count)) continue;
    monthlyTotals.set(row.base_ym, (monthlyTotals.get(row.base_ym) ?? 0) + count);
  }

  return Array.from({ length: 12 }, (_, index) => {
    const month = String(index + 1).padStart(2, "0");
    const yearlyValues = new Map([...monthlyTotals]
      .filter(([baseMonth]) => baseMonth.slice(-2) === month)
      .map(([baseMonth, count]) => [Number(baseMonth.slice(0, 4)), count]));
    const samples = [...yearlyValues]
      .filter(([year]) => year >= STATISTICS_START_YEAR)
      .map(([, count]) => count);
    const comparisonYear = [...yearlyValues.keys()]
      .filter((year) => year >= STATISTICS_START_YEAR && yearlyValues.has(year - 1))
      .sort((left, right) => right - left)[0];
    const currentCount = comparisonYear === undefined ? null : yearlyValues.get(comparisonYear);
    const previousCount = comparisonYear === undefined ? null : yearlyValues.get(comparisonYear - 1);
    const yearOverYearChange = currentCount === null ? null : currentCount - previousCount;

    return {
      month,
      value: average(samples),
      standardDeviation: standardDeviation(samples),
      yearOverYearChange,
      deviationPercent: yearOverYearChange !== null && previousCount !== 0
        ? yearOverYearChange / previousCount * 100
        : null,
    };
  });
}
