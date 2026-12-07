import { useState } from 'react'
import { deleteFaqAnswer, deleteFaqQuestion, loadFaqQuestions, saveFaqAnswer, saveFaqQuestions, updateFaqQuestion } from '../../data/faqQuestionStorage.js'
import './FAQInquiry.css'

const QUESTIONS_PER_PAGE = 5

function HighlightedText({ text, searchTerm }) {
  if (!searchTerm) return text
  // 검색어의 괄호·마침표 등도 정규식이 아닌 입력한 글자 그대로 찾는다.
  const escaped = searchTerm.normalize('NFC').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.normalize('NFC').split(new RegExp(`(${escaped})`, 'giu'))
  return parts.map((part, index) => index % 2 === 1
    ? <mark className="faq-search-highlight" key={index}>{part}</mark>
    : part)
}

export default function FaqQuestions({ view, questions, loadError, onRegistered, onQuestionsChange }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [actionError, setActionError] = useState('')
  const [answerDraft, setAnswerDraft] = useState(null)
  const [answerDeleteId, setAnswerDeleteId] = useState(null)
  const normalizedSearch = searchTerm.normalize('NFC').toLocaleLowerCase('ko-KR')
  const filteredQuestions = searchTerm ? questions.filter(question =>
    question.title.normalize('NFC').toLocaleLowerCase('ko-KR').includes(normalizedSearch) ||
    question.content.normalize('NFC').toLocaleLowerCase('ko-KR').includes(normalizedSearch),
  ) : questions
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / QUESTIONS_PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * QUESTIONS_PER_PAGE
  const visibleQuestions = filteredQuestions.slice(startIndex, startIndex + QUESTIONS_PER_PAGE)
  const windowStart = Math.max(1, Math.min(currentPage - 2, totalPages - 4))
  const windowEnd = Math.min(totalPages, windowStart + 4)
  const pageNumbers = Array.from({ length: windowEnd - windowStart + 1 }, (_, index) => windowStart + index)

  function closeActions() {
    setEditing(null)
    setDeleteId(null)
    setActionError('')
    setAnswerDraft(null)
    setAnswerDeleteId(null)
  }

  function handleAnswerSave(event) {
    event.preventDefault()
    if (!answerDraft.content.trim()) {
      setActionError('답변 내용을 공백이 아닌 글자로 입력해 주세요.')
      return
    }
    try {
      const next = saveFaqAnswer(answerDraft.id, answerDraft.content)
      onQuestionsChange(next)
      closeActions()
      setNotice('답변을 저장했습니다.')
      document.getElementById('faq-page-summary')?.focus({ preventScroll: true })
    } catch {
      setActionError('답변을 저장하지 못했습니다. 입력 내용은 유지됩니다. 브라우저 저장 설정을 확인해 주세요.')
    }
  }

  function handleAnswerDelete(id) {
    try {
      const next = deleteFaqAnswer(id)
      onQuestionsChange(next)
      closeActions()
      setNotice('답변을 삭제했습니다. 질문은 그대로 유지됩니다.')
      document.getElementById('faq-page-summary')?.focus({ preventScroll: true })
    } catch {
      setActionError('답변을 삭제하지 못했습니다. 브라우저 저장 설정을 확인해 주세요.')
    }
  }

  function handleEdit(event) {
    event.preventDefault()
    if (!editing.title.trim() || !editing.content.trim()) {
      setActionError('제목과 질문 내용을 공백이 아닌 글자로 입력해 주세요.')
      return
    }
    try {
      const next = updateFaqQuestion(editing.id, { title: editing.title.trim(), content: editing.content.trim() })
      onQuestionsChange(next)
      setPage(currentPage)
      closeActions()
      setNotice('질문을 수정했습니다. 현재 검색어와 일치하지 않으면 검색 결과에서 제외됩니다.')
      document.getElementById('faq-page-summary')?.focus({ preventScroll: true })
    } catch {
      setActionError('수정 내용을 저장하지 못했습니다. 입력 내용은 유지됩니다. 브라우저 저장 설정을 확인해 주세요.')
    }
  }

  function handleDelete(id) {
    try {
      const next = deleteFaqQuestion(id)
      onQuestionsChange(next)
      setPage(currentPage)
      closeActions()
      setNotice('질문을 삭제했습니다.')
      document.getElementById('faq-page-summary')?.focus({ preventScroll: true })
    } catch {
      setActionError('질문을 삭제하지 못했습니다. 브라우저 저장 설정을 확인해 주세요.')
    }
  }

  function handleSearch(event) {
    event.preventDefault()
    setSearchTerm(searchInput.trim())
    setPage(1)
    setNotice('')
    closeActions()
  }

  function resetSearch() {
    setSearchInput('')
    setSearchTerm('')
    setPage(1)
    setNotice('')
    closeActions()
  }

  function changePage(nextPage) {
    setPage(Math.max(1, Math.min(nextPage, totalPages)))
    setNotice('')
    closeActions()
    const summary = document.getElementById('faq-page-summary')
    summary?.scrollIntoView({ block: 'start', behavior: 'instant' })
    summary?.focus({ preventScroll: true })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('')
    if (!title.trim() || !content.trim()) {
      setError('제목과 질문 내용을 공백이 아닌 글자로 입력해 주세요.')
      return
    }
    const question = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    }
    try {
      // 등록할 때 저장된 목록을 다시 읽어 다른 탭에서 쓴 질문도 유지한다.
      const nextQuestions = [question, ...loadFaqQuestions()]
      saveFaqQuestions(nextQuestions)
      setTitle('')
      setContent('')
      setError('')
      setPage(1)
      setSearchInput('')
      setSearchTerm('')
      closeActions()
      setNotice('질문이 등록되었습니다. 목록 맨 위에서 확인할 수 있습니다.')
      onRegistered(nextQuestions)
    } catch {
      setError('질문을 저장하지 못했습니다. 입력 내용은 유지됩니다. 브라우저의 저장 공간과 설정을 확인해 주세요.')
    }
  }

  return <>
    <section className="faq-questions" id="faq-view-write" hidden={view !== 'write'} aria-label="질문 남기기">
    <p className="faq-questions-note" id="faq-questions-note">직접 등록하는 질문은 현재 브라우저에만 저장되며 다른 사람에게 전달되지 않습니다. 브라우저 저장 데이터를 삭제하면 직접 등록한 질문도 지워집니다.</p>
    <form className="faq-question-form" onSubmit={handleSubmit} aria-describedby="faq-questions-note">
      <label htmlFor="faq-question-title">제목 (필수, 최대 100자)</label>
      <input id="faq-question-title" value={title} onChange={event => setTitle(event.target.value)} maxLength={100} required />
      <label htmlFor="faq-question-content">질문 내용 (필수, 최대 2,000자)</label>
      <textarea id="faq-question-content" value={content} onChange={event => setContent(event.target.value)} maxLength={2000} rows={5} required />
      <p className="faq-questions-note">이름, 전화번호 등 개인정보는 입력하지 마세요.</p>
      {(error || loadError) && <p className="faq-question-error" role="alert">{error || loadError}</p>}
      <button type="submit">질문 등록</button>
    </form>
    </section>
    <section className="faq-questions" id="faq-view-list" hidden={view !== 'list'} aria-label="등록한 질문">
    <p className="faq-questions-note">기본 질문과 직접 등록한 질문을 수정·삭제할 수 있습니다. 변경 사항은 현재 브라우저에만 저장됩니다.</p>
    <form className="faq-question-search" role="search" aria-label="등록한 질문 검색" onSubmit={handleSearch}>
      <label htmlFor="faq-question-search">제목·내용 검색</label>
      <div className="faq-question-search-controls">
        <input type="search" id="faq-question-search" placeholder="검색어를 입력하세요" value={searchInput} onChange={event => setSearchInput(event.target.value)} />
        <button type="submit">검색</button>
        <button type="button" className="faq-search-reset" onClick={resetSearch}>초기화</button>
      </div>
    </form>
    {loadError && <p className="faq-question-error" role="alert">{loadError}</p>}
    <p className="faq-question-notice" role="status">{notice}</p>
    <p className="faq-page-summary" id="faq-page-summary" tabIndex={-1} aria-live="polite">
      {searchTerm ? <>“{searchTerm}” 검색 결과 {filteredQuestions.length}개 (전체 {questions.length}개)</> : <>전체 {questions.length}개</>}
      {filteredQuestions.length > 0 && <> · {startIndex + 1}–{startIndex + visibleQuestions.length}개 표시 · {currentPage} / {totalPages}페이지</>}
    </p>
    {filteredQuestions.length === 0 ? <p className="faq-questions-note">{searchTerm ? '검색 결과가 없습니다. 다른 검색어를 입력하거나 초기화를 눌러 주세요.' : '아직 등록한 질문이 없습니다.'}</p> :
      <ol className="faq-user-question-list" start={startIndex + 1}>
        {visibleQuestions.map(question => <li key={question.id}>
          <article>
            <h4><HighlightedText text={question.title} searchTerm={searchTerm} /></h4>
            <time dateTime={question.createdAt}>{new Date(question.createdAt).toLocaleString('ko-KR')}</time>
            {editing?.id === question.id ? <form className="faq-question-edit" aria-label="질문 수정" onSubmit={handleEdit}>
              <label htmlFor={`faq-edit-title-${question.id}`}>제목 수정 (필수, 최대 100자)</label>
              <input id={`faq-edit-title-${question.id}`} value={editing.title} onChange={event => setEditing({ ...editing, title: event.target.value })} maxLength={100} required autoFocus />
              <label htmlFor={`faq-edit-content-${question.id}`}>내용 수정 (필수, 최대 2,000자)</label>
              <textarea id={`faq-edit-content-${question.id}`} value={editing.content} onChange={event => setEditing({ ...editing, content: event.target.value })} maxLength={2000} rows={5} required />
              {actionError && <p className="faq-question-error" role="alert">{actionError}</p>}
              <div className="faq-question-actions"><button type="submit">저장</button><button type="button" onClick={closeActions}>취소</button></div>
            </form> : <>
              <p><HighlightedText text={question.content} searchTerm={searchTerm} /></p>
              {deleteId === question.id ? <div className="faq-delete-confirm" role="group" aria-label="질문 삭제 확인">
                <p>이 질문과 연결된 답변을 삭제하시겠습니까? 삭제한 내용은 복구할 수 없습니다.</p>
                {actionError && <p className="faq-question-error" role="alert">{actionError}</p>}
                <div className="faq-question-actions"><button type="button" onClick={closeActions} autoFocus>취소</button><button type="button" className="faq-delete-button" onClick={() => handleDelete(question.id)}>삭제 확인</button></div>
              </div> : <div className="faq-question-actions">
                <button type="button" onClick={() => { closeActions(); setNotice(''); setEditing({ id: question.id, title: question.title, content: question.content }) }}>수정</button>
                <button type="button" className="faq-delete-button" onClick={() => { closeActions(); setNotice(''); setDeleteId(question.id) }}>삭제</button>
              </div>}
            </>}
            {editing?.id !== question.id && deleteId !== question.id && <section className="faq-question-answer" aria-label="질문에 대한 답변">
              {answerDraft?.id === question.id ? <form className="faq-answer-form" aria-label="답변 작성·수정" onSubmit={handleAnswerSave}>
                <label htmlFor={`faq-answer-${question.id}`}>답변 내용 (필수, 최대 2,000자)</label>
                <textarea id={`faq-answer-${question.id}`} value={answerDraft.content} onChange={event => setAnswerDraft({ ...answerDraft, content: event.target.value })} maxLength={2000} rows={5} required autoFocus />
                {actionError && <p className="faq-question-error" role="alert">{actionError}</p>}
                <div className="faq-question-actions"><button type="submit">답변 저장</button><button type="button" onClick={closeActions}>답변 취소</button></div>
              </form> : question.answer ? <>
                <h5>답변</h5>
                <time dateTime={question.answer.updatedAt}>최근 저장: {new Date(question.answer.updatedAt).toLocaleString('ko-KR')}</time>
                <p className="faq-answer-content">{question.answer.content}</p>
                {answerDeleteId === question.id ? <div className="faq-delete-confirm" role="group" aria-label="답변 삭제 확인">
                  <p>답변을 삭제하시겠습니까? 질문은 유지되며, 삭제한 답변은 복구할 수 없습니다.</p>
                  {actionError && <p className="faq-question-error" role="alert">{actionError}</p>}
                  <div className="faq-question-actions"><button type="button" onClick={closeActions} autoFocus>답변 삭제 취소</button><button type="button" className="faq-delete-button" onClick={() => handleAnswerDelete(question.id)}>답변 삭제 확인</button></div>
                </div> : <div className="faq-question-actions">
                  <button type="button" onClick={() => { closeActions(); setNotice(''); setAnswerDraft({ id: question.id, content: question.answer.content }) }}>답변 수정</button>
                  <button type="button" className="faq-delete-button" onClick={() => { closeActions(); setNotice(''); setAnswerDeleteId(question.id) }}>답변 삭제</button>
                </div>}
              </> : <div className="faq-question-actions">
                <button type="button" onClick={() => { closeActions(); setNotice(''); setAnswerDraft({ id: question.id, content: '' }) }}>답변 작성</button>
              </div>}
            </section>}
          </article>
        </li>)}
      </ol>}
    {totalPages > 1 && <nav className="faq-pagination" aria-label="등록한 질문 페이지 이동">
      <button type="button" onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1}>이전</button>
      {windowStart > 1 && <>
        <button type="button" aria-label="1페이지" onClick={() => changePage(1)}>1</button>
        {windowStart > 2 && <span className="faq-pagination-gap" aria-hidden="true">…</span>}
      </>}
      {pageNumbers.map(number => <button type="button" key={number} aria-label={`${number}페이지`} aria-current={currentPage === number ? 'page' : undefined} onClick={() => changePage(number)}>{number}</button>)}
      {windowEnd < totalPages && <>
        {windowEnd < totalPages - 1 && <span className="faq-pagination-gap" aria-hidden="true">…</span>}
        <button type="button" aria-label={`${totalPages}페이지`} onClick={() => changePage(totalPages)}>{totalPages}</button>
      </>}
      <button type="button" onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages}>다음</button>
    </nav>}
    </section>
  </>
}
