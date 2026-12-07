const STORAGE_PREFIX = 'busan-tourism-faq-feedback-v1:'

export function loadFaqFeedback(faqId) {
  const saved = window.localStorage.getItem(`${STORAGE_PREFIX}${faqId}`)
  if (saved === null || saved === 'like' || saved === 'dislike') return saved
  throw new Error('저장된 평가를 불러올 수 없습니다.')
}

export function saveFaqFeedback(faqId, selection) {
  if (selection !== null && selection !== 'like' && selection !== 'dislike') {
    throw new Error('올바르지 않은 평가입니다.')
  }
  if (selection === null) window.localStorage.removeItem(`${STORAGE_PREFIX}${faqId}`)
  else window.localStorage.setItem(`${STORAGE_PREFIX}${faqId}`, selection)
}
