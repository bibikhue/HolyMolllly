export const EVENT_CATEGORIES = [
  { id: "mice", label: "MICE 행사", color: "#3478c8" },
  { id: "festival", label: "축제", color: "#e9823b" },
  { id: "concert", label: "콘서트", color: "#8b68c8" },
];

export const HOLIDAY_CATEGORY = { id: "holiday", label: "공휴일", color: "#c45a73" };

export function getEventCategory(id) {
  return id === HOLIDAY_CATEGORY.id ? HOLIDAY_CATEGORY : EVENT_CATEGORIES.find(category => category.id === id);
}
