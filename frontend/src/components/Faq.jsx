import { useState } from 'react'
import { faqCategories, faqItems, featuredFaqIds } from '../data/faqData.js'
import { loadFaqQuestions } from '../data/faqQuestionStorage.js'
import { faqQuestionSamples } from '../data/faqQuestionSamples.js'
import './Faq.css'
import FaqQuestions from './FaqQuestions.jsx'
import FaqFeedback from './FaqFeedback.jsx'

export default function Faq({ mode = 'faq' }) {
  const isInquiry = mode === 'inquiry'
  const sectionId = isInquiry ? 'project-inquiry' : 'project-faq'
  const [view, setView] = useState(isInquiry ? 'write' : 'faq')
  const [selectedCategory, setSelectedCategory] = useState('featured')
  const [searchInput, setSearchInput] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const normalizedSearch = searchTerm.normalize('NFC').toLocaleLowerCase()
  const matchingItems = faqItems.filter(item => item.published && (!normalizedSearch ||
    item.question.normalize('NFC').toLocaleLowerCase().includes(normalizedSearch) ||
    item.answer.normalize('NFC').toLocaleLowerCase().includes(normalizedSearch)))
  function resetSearch() {
    setSearchInput('')
    setSearchTerm('')
  }
  const [initial] = useState(() => {
    if (!isInquiry) return { questions: [], error: '' }
    try {
      return { questions: loadFaqQuestions(), error: '' }
    } catch {
      return { questions: [...faqQuestionSamples], error: '브라우저에 저장한 질문을 불러오지 못했습니다. 기본 질문 100개를 표시합니다. 브라우저의 저장 설정을 확인해 주세요.' }
    }
  })
  const [questions, setQuestions] = useState(initial.questions)
  const menus = [
    { id: 'write', label: '문의 작성' },
    { id: 'list', label: `문의 내역 (${questions.length}개)` },
  ]
  function changeView(next) {
    setView(next)
    document.getElementById(sectionId)?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  return <section className="faq-page project-content-shell project-detail-section" id={sectionId} tabIndex={-1} aria-labelledby="faq-title">
    <div className="project-section-heading faq-heading">
      <p className="faq-eyebrow">이용 안내</p>
      <div className="faq-title-row">
        <h1 id="faq-title">{isInquiry ? '1:1 문의하기' : '자주 묻는 질문'}</h1>
        {!isInquiry && <a className="faq-inquiry-button" href="#/project?focus=inquiry">1:1 문의하기 <span aria-hidden="true">↗</span></a>}
      </div>
      <p className="faq-description">{view === 'faq' ? '궁금한 질문을 선택하면 답변을 확인할 수 있습니다.' : view === 'write' ? '궁금한 내용을 작성하고 등록해 주세요.' : '등록된 질문을 최신 등록 순서로 확인하세요.'}</p>
    </div>
    {isInquiry && <nav className="faq-view-nav" aria-label="문의 화면 선택">
      {menus.map(menu => <button type="button" key={menu.id} aria-pressed={view === menu.id} aria-controls={`faq-view-${menu.id}`} onClick={() => changeView(menu.id)}>
        <span>{menu.label}</span>
      </button>)}
    </nav>}
    {!isInquiry && <div id="faq-view-faq">
    <p className="faq-feedback-note">좋아요·싫어요는 현재 브라우저의 선택만 표시하며, 다른 이용자의 평가와 합산되지 않습니다.</p>
    <form className="faq-search" role="search" aria-label="FAQ 검색" onSubmit={event => {
      event.preventDefault()
      setSearchTerm(searchInput.trim())
    }}>
      <label htmlFor="faq-search-input">질문·답변 검색</label>
      <div className="faq-search-controls">
        <input id="faq-search-input" type="search" value={searchInput} onChange={event => setSearchInput(event.target.value)} placeholder="궁금한 내용을 입력하세요" />
        <button type="submit">검색</button>
        <button type="button" className="faq-search-reset" onClick={resetSearch}>초기화</button>
      </div>
    </form>
    <nav className="faq-category-links" aria-label="FAQ 질문 분류">
      {faqCategories.map(category => <button type="button" key={category.id} aria-pressed={!searchTerm && selectedCategory === category.id} onClick={() => {
        setSelectedCategory(category.id)
        resetSearch()
      }}>{category.label}</button>)}
    </nav>
    <p className="faq-search-status" role="status">{searchTerm ? matchingItems.length
      ? `“${searchTerm}” 검색 결과 ${matchingItems.length}개 · 모든 분류의 질문과 답변에서 검색했습니다.`
      : `“${searchTerm}” 검색 결과가 없습니다.` : ''}</p>
    {faqCategories.filter(category => searchTerm ? category.id !== 'featured' : category.id === selectedCategory).map(category => {
      const items = category.id === 'featured'
        ? featuredFaqIds.map(id => matchingItems.find(item => item.id === id)).filter(Boolean)
        : matchingItems.filter(item => item.category === category.id)
      if (!items.length) return null
      return <section className="faq-group" id={`faq-group-${category.id}`} key={category.id} tabIndex={-1} aria-labelledby={`faq-heading-${category.id}`}>
        <h2 id={`faq-heading-${category.id}`}>{category.title}</h2>
        <div className="faq-list">
          {items.map(item => <details className="faq-item" key={item.id}>
            <summary><span className="faq-question-mark" aria-hidden="true">Q</span><span>{item.question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
            <div className="faq-answer"><p>{item.answer}</p><FaqFeedback faqId={item.id} question={item.question} /></div>
          </details>)}
        </div>
      </section>
    })}
    </div>}
    {isInquiry && <FaqQuestions view={view} questions={questions} loadError={initial.error} onQuestionsChange={setQuestions} onRegistered={nextQuestions => {
      setQuestions(nextQuestions)
      changeView('list')
      document.getElementById(sectionId)?.focus({ preventScroll: true })
    }} />}
  </section>
}
