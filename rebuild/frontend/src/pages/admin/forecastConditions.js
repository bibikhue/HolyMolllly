export function conditionKey(district, month) {
  return `${district}:${month}`;
}

export function getConditionValues(config, district, month, edits) {
  const baseline = config?.districts?.[district]?.months?.[month];
  if (!baseline) return null;
  return { ...baseline, ...edits[conditionKey(district, month)] };
}

export function updateConditionValues(values, field, input) {
  const numeric = Number(input);
  if (!Number.isFinite(numeric)) return values;
  const next = { ...values, [field]: Math.max(0, Math.trunc(numeric)) };
  const events = next.mapped_meetings + next.mapped_exhibitions + next.mapped_performances;
  next.mapped_event_days = Math.max(events, next.mapped_event_days);
  next.mapped_weekend_days = Math.min(next.mapped_weekend_days, next.mapped_event_days);
  next.mapped_large_performances = Math.min(next.mapped_large_performances, next.mapped_performances);
  if (!next.mapped_performances) next.mapped_capacity_days_log = 0;
  if (!events) {
    next.mapped_event_days = 0;
    next.mapped_weekend_days = 0;
  }
  return next;
}

export function toEventModelFeatures(values) {
  return { ...values, mapped_capacity_days_log: Math.log1p(values.mapped_capacity_days_log) };
}
