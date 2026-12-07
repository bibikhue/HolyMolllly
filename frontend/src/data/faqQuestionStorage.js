import { faqQuestionSamples } from './faqQuestionSamples.js'

const STORAGE_KEY = 'busan-tourism-faq-questions-v1'
const sampleIds = new Set(faqQuestionSamples.map(question => question.id))
const sampleSignatures = new Set(faqQuestionSamples.map(question => JSON.stringify([question.title, question.content])))

function isSample(question) {
  return sampleIds.has(question.id) || sampleSignatures.has(JSON.stringify([question.title, question.content]))
}

export function loadFaqQuestions() {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (!saved) return [...faqQuestionSamples]
  const parsed = JSON.parse(saved)
  const isSnapshot = parsed?.version === 2
  const questions = isSnapshot ? parsed.questions : parsed
  if (!Array.isArray(questions) || !questions.every(question =>
    question && typeof question.id === 'string' &&
    typeof question.title === 'string' && typeof question.content === 'string' &&
    typeof question.createdAt === 'string' && Number.isFinite(Date.parse(question.createdAt)) &&
    (question.answer == null || (typeof question.answer.content === 'string' &&
      typeof question.answer.updatedAt === 'string' && Number.isFinite(Date.parse(question.answer.updatedAt)))),
  )) throw new Error('저장된 질문을 불러올 수 없습니다.')
  // 이전에 브라우저에 등록한 동일 질문 100개는 기본 질문과 중복 표시하지 않는다.
  return isSnapshot ? questions : [...questions.filter(question => !isSample(question)), ...faqQuestionSamples]
}

export function saveFaqQuestions(questions) {
  // 목록 전체를 저장해 기본 질문의 수정·삭제도 새로고침 후 유지한다.
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, questions }))
}

export function updateFaqQuestion(id, changes) {
  const questions = loadFaqQuestions()
  if (!questions.some(question => question.id === id)) throw new Error('질문을 찾을 수 없습니다.')
  const next = questions.map(question => question.id === id
    ? { ...question, title: changes.title, content: changes.content }
    : question)
  saveFaqQuestions(next)
  return next
}

export function deleteFaqQuestion(id) {
  const next = loadFaqQuestions().filter(question => question.id !== id)
  saveFaqQuestions(next)
  return next
}

export function saveFaqAnswer(id, content) {
  const text = content.trim()
  if (!text || text.length > 2000) throw new Error('답변은 1자 이상 2,000자 이하로 입력해 주세요.')
  return changeFaqAnswer(id, { content: text, updatedAt: new Date().toISOString() })
}

export function deleteFaqAnswer(id) {
  return changeFaqAnswer(id, null)
}

function changeFaqAnswer(id, answer) {
  const questions = loadFaqQuestions()
  if (!questions.some(question => question.id === id)) throw new Error('질문을 찾을 수 없습니다.')
  const next = questions.map(question => question.id === id ? { ...question, answer } : question)
  saveFaqQuestions(next)
  return next
}
