import { useState } from 'react'
import { loadFaqFeedback, saveFaqFeedback } from '../data/faqFeedbackStorage.js'
import './FaqFeedback.css'

export default function FaqFeedback({ faqId, question }) {
  const [initial] = useState(() => {
    try {
      return { selection: loadFaqFeedback(faqId), error: '' }
    } catch {
      return { selection: null, error: '저장된 평가를 불러오지 못했습니다.' }
    }
  })
  const [selection, setSelection] = useState(initial.selection)
  const [error, setError] = useState(initial.error)
  const [notice, setNotice] = useState('')

  function handleFeedback(value) {
    const next = selection === value ? null : value
    try {
      saveFaqFeedback(faqId, next)
      setSelection(next)
      setError('')
      setNotice(next === null ? '평가를 취소했습니다.' : `${next === 'like' ? '좋아요' : '싫어요'}를 선택했습니다.`)
    } catch {
      setNotice('')
      setError('평가를 저장하지 못했습니다. 브라우저의 저장 공간과 설정을 확인해 주세요.')
    }
  }

  return <div className="faq-feedback" role="group" aria-label={`${question} 답변 평가`}>
    <span className="faq-feedback-label">이 답변이 도움이 되었나요?</span>
    <div className="faq-feedback-buttons">
      <button type="button" aria-pressed={selection === 'like'} onClick={() => handleFeedback('like')}>
        <span aria-hidden="true">👍</span> 좋아요 <span>{selection === 'like' ? 1 : 0}</span>
      </button>
      <button type="button" aria-pressed={selection === 'dislike'} onClick={() => handleFeedback('dislike')}>
        <span aria-hidden="true">👎</span> 싫어요 <span>{selection === 'dislike' ? 1 : 0}</span>
      </button>
    </div>
    <span className="faq-feedback-status" role="status">{notice}</span>
    {error && <span className="faq-feedback-error" role="alert">{error}</span>}
  </div>
}
