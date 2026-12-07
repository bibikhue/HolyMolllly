import { useEffect, useRef, useState } from 'react'
import './App.css'
import VisitorOverview from './components/VisitorOverview'
import ProjectIntro from './components/ProjectIntro'
import DashboardHome from './components/DashboardHome'
import DataChatbot from './components/DataChatbot'
import AnalysisReport from './components/AnalysisReport'
import EventCalendarPage from './components/EventCalendarPage'
import CountryTourism from './components/CountryTourism'
import ForecastOutlook from './components/ForecastOutlook'
import NotFound from './components/NotFound'
import { loadTourismOverviewData } from './data/tourismOverviewData'
import { monthLabel } from './data/visitorDemo'
import { formatBuildInfo } from './utils/buildInfo'
import { resolvePage } from './utils/route'
import { projectSections } from './data/projectInfo'

const buildInfoLabel = formatBuildInfo(__BUILD_TIME__, __GIT_HASH__)

const SITE_NAME = '부산 관광 나침반'
// 주 메뉴. lead는 메뉴를 펼쳤을 때 칸 위에 보이는 부제(왼쪽부터 이어 읽힘).
const menus = [
  { title: '부산시 관계자', page: 'visitors', lead: '부산 관광 현황과 정책 자료를 살펴보세요.', items: ['국가별 방문현황', '국가별 소비분석', '분석리포트', 'What-if 시뮬레이터'] },
  { title: '소상공인', page: 'visitors', lead: '관광객 흐름과 소비 정보를 확인하세요.', items: ['방문 패턴 분석', '소비 패턴 분석', '주간행사일정'] },
  { title: '외국인 관광객', page: 'visitors', lead: '부산 관광과 이동 정보를 찾아보세요.', items: ['교통이 편한 숙소찾기', '다양한 관광지 찾기', '추천 코스'] },
  { title: '통합캘린더', page: 'events', lead: '부산에서 열리는 MICE 행사와 축제 일정을 확인하세요.', items: ['통합캘린더'] },
]
// 프로젝트 소개는 주 메뉴에서 숨기고(11/11 결정) 사이트맵과 푸터에서만 연결함.
const sitemapGroups = [...menus.map(menu => [menu.title, menu.items]), ['프로젝트 소개', projectSections.map(section => section.label)]]
const itemLabels = { '통합캘린더': '통합캘린더', '주간행사일정': '주간행사일정', '국가별 관광': '국가 비교', '관광수요 전망': '부산 방문객 전망', '분석 리포트': '자동 리포트' }
const pendingMenus = new Set(['What-if 시뮬레이터', '편의시설 지도'])
const visitorRoutes = { '핵심 지표 요약': 'kpi', '핵심지표': 'kpi', '월별 방문 추이': 'trend', '방문 패턴 분석': 'trend', '지역별 현황': 'region', '업종별 소비': 'industry', '소비 패턴 분석': 'industry' }
const visitorFocus = hash => { const focus = new URLSearchParams(hash.split('?')[1] || '').get('focus'); return Object.values(visitorRoutes).includes(focus) ? focus : 'kpi' }
const countryRoutes = { '국가 비교': 'compare', '국가별 방문현황': 'compare', '국가별 소비분석': 'detail', '국가별 상세': 'detail', '계절성 비교': 'season', '언어권별 관심 관광지': 'interest' }
const countryFocus = hash => { const focus = new URLSearchParams(hash.split('?')[1] || '').get('focus'); return Object.values(countryRoutes).includes(focus) ? focus : 'compare' }
const countryCode = hash => new URLSearchParams(hash.split('?')[1] || '').get('country')
const outlookRoutes = { '부산 방문객 전망': 'busan', '국가별 방문객 전망': 'countries', '예측 정확도': 'accuracy' }
const outlookFocus = hash => { const focus = new URLSearchParams(hash.split('?')[1] || '').get('focus'); return Object.values(outlookRoutes).includes(focus) ? focus : 'busan' }
const projectRoutes = Object.fromEntries(projectSections.map(section => [section.label, section.id]))
const projectFocus = hash => { const focus = new URLSearchParams(hash.split('?')[1] || '').get('focus'); return Object.values(projectRoutes).includes(focus) ? focus : 'about' }
const reportRoutes = { '자동 리포트': 'overview', '분석리포트': 'overview', '관광수요 주요 변화': 'overview', '국가별 수요 특징': 'markets', '국가별 분석 결과': 'markets', '정책·마케팅 시사점': 'implications' }
const touristTabs = { '교통이 편한 숙소찾기': 'lodging', '다양한 관광지 찾기': 'attractions', '추천 코스': 'routes' }
const reportFocus = (hash) => new URLSearchParams(hash.split('?')[1] || '').get('focus') || 'overview'
const getPage = () => resolvePage(window.location.pathname, window.location.hash)
const appHashHref = hash => window.location.pathname === '/' || window.location.pathname === '/index.html' ? hash : `/${hash}`
const navigateToAppHash = hash => {
  if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
    window.location.assign(hash)
    return
  }
  window.history.pushState(null, '', `/${hash}`)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

const printTimeLabel = date => {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date).map(({ type, value }) => [type, value]))
  return `${parts.year}.${parts.month}.${parts.day} ${parts.hour}:${parts.minute}`
}

const printSelectionLabel = () => {
  const main = document.querySelector('.dashboard-main')
  if (!main) return ''
  const selections = [...main.querySelectorAll('select')].map(select =>
    `${select.getAttribute('aria-label') || '선택값'}: ${select.selectedOptions[0]?.textContent.trim() || select.value}`)
  main.querySelectorAll('.chart-view-toggle').forEach(group => {
    const selected = group.querySelector('[aria-pressed="true"]')
    if (selected) selections.push(`${group.getAttribute('aria-label') || '보기 방식'}: ${selected.textContent.trim()}`)
  })
  main.querySelectorAll('input[type="checkbox"]').forEach(input => {
    const label = input.closest('label')?.textContent.trim()
    if (label) selections.push(`${label}: ${input.checked ? '선택' : '선택 안 함'}`)
  })
  return selections.length ? `선택 조건 · ${selections.join(' · ')}` : ''
}

function Icon({ name }) {
  const paths = {
    chevron: <path d="m5 9 7 7 7-7" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    grid: <><rect x="4" y="4" width="6.5" height="6.5" rx="1.6" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" /></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Logo() {
  return <a className="brand" href={appHashHref('#/')} aria-label={`${SITE_NAME} 홈`}>
    <img className="brand-emblem" src="/brand/mapsosa-emblem-clear.png" alt="" width="46" height="46" />
    <span className="brand-copy"><strong>{SITE_NAME}</strong><span>외국인 관광 데이터로 읽는 부산</span></span>
  </a>
}

function Footer({ onOpen, dataStatus }) {
  const [relatedOpen, setRelatedOpen] = useState(false)
  const relatedMenu = useRef(null)
  const relatedButton = useRef(null)
  useEffect(() => {
    if (!relatedOpen) return undefined
    const closeOutside = event => {
      if (!relatedMenu.current?.contains(event.target)) setRelatedOpen(false)
    }
    const closeOnEscape = event => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setRelatedOpen(false)
      relatedButton.current?.focus()
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [relatedOpen])

  return <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-top">
        <div className="footer-brand-group">
        <a className="footer-brand" href={appHashHref('#/')} aria-label={`${SITE_NAME} 홈`}>
          <img className="footer-emblem" src="/brand/mapsosa-emblem-clear.png" alt="" width="44" height="44" />
          <span className="footer-brand-copy"><strong>{SITE_NAME}</strong><span>외국인 관광 데이터로 읽는 부산</span></span>
        </a>
        <nav className="footer-support-links" aria-label="이용 문의 메뉴">
          <a href={appHashHref('#/project?focus=faq')} onClick={event => { event.preventDefault(); onOpen('FAQ') }}>FAQ</a>
          <a href={appHashHref('#/project?focus=inquiry')} onClick={event => { event.preventDefault(); onOpen('1:1 문의하기') }}>1:1 문의하기</a>
        </nav>
        </div>
        <nav className="footer-links" aria-label="푸터 메뉴">
          <a href={appHashHref('#/project?focus=about')} onClick={event => { event.preventDefault(); onOpen('프로젝트 소개') }}>프로젝트 소개</a>
          <a href={appHashHref('#/project?focus=scope')} onClick={event => { event.preventDefault(); onOpen('분석 범위 안내') }}>분석 범위 안내</a>
          <a className="footer-data-link" href={appHashHref('#/project?focus=data')} onClick={event => { event.preventDefault(); onOpen('데이터 출처·기준') }}>데이터 출처·기준</a>
          <div className="footer-related-menu" ref={relatedMenu}>
            <button type="button" ref={relatedButton} aria-expanded={relatedOpen} aria-controls="footer-related-list" onClick={() => setRelatedOpen(open => !open)}>관련 사이트 <span className="footer-related-chevron" aria-hidden="true">{relatedOpen ? '▴' : '▾'}</span></button>
            <ul className="footer-related-popover" id="footer-related-list" hidden={!relatedOpen}>
              <li><a href="https://datalab.visitkorea.or.kr/" target="_blank" rel="noopener noreferrer" onClick={() => setRelatedOpen(false)}>한국관광 데이터랩<span className="footer-external-mark" aria-hidden="true">↗</span><span className="footer-visually-hidden"> (새 창)</span></a></li>
              <li><a href="https://know.tour.go.kr/" target="_blank" rel="noopener noreferrer" onClick={() => setRelatedOpen(false)}>관광지식정보시스템<span className="footer-external-mark" aria-hidden="true">↗</span><span className="footer-visually-hidden"> (새 창)</span></a></li>
              <li><a href="https://www.visitbusan.net/kr/index.do" target="_blank" rel="noopener noreferrer" onClick={() => setRelatedOpen(false)}>비짓부산<span className="footer-external-mark" aria-hidden="true">↗</span><span className="footer-visually-hidden"> (새 창)</span></a></li>
              <li><a href="https://www.busan.go.kr/" target="_blank" rel="noopener noreferrer" onClick={() => setRelatedOpen(false)}>부산광역시<span className="footer-external-mark" aria-hidden="true">↗</span><span className="footer-visually-hidden"> (새 창)</span></a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">© 2026 팀 맙소사</p>
        <p className="footer-data-note"><span className="footer-data-desktop">방문객·소비 {dataStatus?.isMock ? '예시 자료' : '자료'}{dataStatus?.asOf ? `(기준 ${monthLabel(dataStatus.asOf)})` : '(기준 확인 중)'} · 행사 일정 부산 MICE 플랫폼 · 예측은 참고 정보</span><span className="footer-data-mobile">방문객·소비 {dataStatus?.isMock ? '예시 자료' : '자료'}({dataStatus?.asOf ? monthLabel(dataStatus.asOf) : '기준 확인 중'}) · 부산 MICE · 예측 참고</span></p>
        <p className="footer-build-info">{buildInfoLabel}</p>
        <button className="footer-top-button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>맨 위로 <span aria-hidden="true">↑</span></button>
      </div>
    </div>
  </footer>
}

function App() {
  const [activeMenu, setActiveMenu] = useState(null)
  const [dialog, setDialog] = useState(null)
  const [dataStatus, setDataStatus] = useState(null)
  const [visitorDataStatus, setVisitorDataStatus] = useState(null)
  const [page, setPage] = useState(getPage)
  const [pageHash, setPageHash] = useState(() => window.location.hash)
  const [touristTab, setTouristTab] = useState(null)
  const visibleDataStatus = page === 'visitors' ? visitorDataStatus : dataStatus
  const menuButtons = useRef([])
  const navigation = useRef(null)
  const printTitle = useRef(null)
  const printTime = useRef(null)
  const printUrl = useRef(null)
  const printSelections = useRef(null)
  const openedDetails = useRef([])
  useEffect(() => {
    const controller = new AbortController()
    loadTourismOverviewData({ signal: controller.signal }).then(data => {
      setDataStatus({ isMock: data.isMock, asOf: data.asOf })
    }).catch(error => { if (error.name !== 'AbortError') console.error('데이터 상태를 불러오지 못했습니다.', error) })
    return () => controller.abort()
  }, [])
  useEffect(() => {
    const pageTitles = { notFound: '화면을 찾을 수 없음', events: '부산 행사 캘린더', reports: '자동 분석 리포트', project: '프로젝트 소개', visitors: '부산 관광 한눈에', countries: '국가별 관광', outlook: '관광수요 전망' }
    const projectTitles = { faq: '자주 묻는 질문 FAQ', inquiry: '1:1 문의하기' }
    const title = page === 'project' ? projectTitles[projectFocus(pageHash)] || pageTitles.project : pageTitles[page]
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | 외국인 관광 대시보드`
  }, [page, pageHash])
  useEffect(() => {
    if (page !== 'notFound') return undefined
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [page])
  useEffect(() => {
    const updatePage = () => {
      setPage(getPage())
      setPageHash(window.location.hash)
      setActiveMenu(null)
      setDialog(null)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', updatePage)
    window.addEventListener('popstate', updatePage)
    return () => {
      window.removeEventListener('hashchange', updatePage)
      window.removeEventListener('popstate', updatePage)
    }
  }, [])
  useEffect(() => {
    if (page !== 'notFound') return undefined
    const followAppLink = event => {
      if (event.button !== 0 || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="/#/"]') : null
      if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return
      const href = anchor.getAttribute('href')
      event.preventDefault()
      event.stopPropagation()
      navigateToAppHash(href.slice(1))
    }
    document.addEventListener('click', followAppLink, true)
    return () => document.removeEventListener('click', followAppLink, true)
  }, [page])
  useEffect(() => {
    const close = (event) => {
      if (event.key !== 'Escape') return
      if (activeMenu !== null && navigation.current?.contains(document.activeElement)) menuButtons.current[activeMenu]?.focus()
      setActiveMenu(null)
      setDialog(null)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [activeMenu])
  useEffect(() => {
    const beforePrint = () => {
      const title = document.title
      printTitle.current.textContent = title.startsWith(`${SITE_NAME} | `) ? title.slice(`${SITE_NAME} | `.length) : title.replace(` | ${SITE_NAME}`, '')
      printTime.current.textContent = printTimeLabel(new Date())
      printUrl.current.textContent = window.location.href
      printSelections.current.textContent = printSelectionLabel()
      document.querySelectorAll('.dashboard-main details:not([open])').forEach(detail => {
        openedDetails.current.push(detail)
        detail.open = true
      })
    }
    const afterPrint = () => {
      openedDetails.current.forEach(detail => { detail.open = false })
      openedDetails.current = []
    }
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)
    return () => {
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
      afterPrint()
    }
  }, [])
  const openCountryHash = destination => {
    setDialog(null)
    const hash = destination.startsWith('#') ? destination : `#${destination}`
    if (window.location.hash === hash && getPage() !== 'notFound') {
      requestAnimationFrame(() => {
        const section = document.getElementById(`country-${countryFocus(hash)}`)
        section?.scrollIntoView({ block: 'start', behavior: 'instant' })
        section?.focus({ preventScroll: true })
      })
    } else navigateToAppHash(hash)
  }
  const openDialog = (title) => {
    setActiveMenu(null)
    if (title.startsWith('#/countries')) {
      openCountryHash(title)
      return
    }
    if (Object.hasOwn(touristTabs, title)) {
      setDialog(null)
      setActiveMenu(null)
      setPage('dashboard')
      setTouristTab(touristTabs[title])
      return
    }
    if (Object.hasOwn(visitorRoutes, title)) {
      setDialog(null)
      if (getPage() !== 'notFound') setPage('visitors')
      const destination = `/visitors?focus=${visitorRoutes[title]}`
      if (window.location.hash === `#${destination}` && getPage() !== 'notFound') {
        requestAnimationFrame(() => { const section = document.getElementById(`visitor-${visitorRoutes[title]}`); section?.scrollIntoView({ block: 'start', behavior: 'instant' }); section?.focus({ preventScroll: true }) })
      } else navigateToAppHash(`#${destination}`)
      return
    }
    if (Object.hasOwn(countryRoutes, title) || title === '국가별 방문 규모') {
      openCountryHash(`/countries?focus=${countryRoutes[title] || 'compare'}`)
      return
    }
    if (Object.hasOwn(outlookRoutes, title)) {
      setDialog(null)
      const destination = `/outlook?focus=${outlookRoutes[title]}`
      if (window.location.hash === `#${destination}` && getPage() !== 'notFound') {
        requestAnimationFrame(() => { const section = document.getElementById(`outlook-${outlookRoutes[title]}`); section?.scrollIntoView({ block: 'start', behavior: 'instant' }); section?.focus({ preventScroll: true }) })
      } else navigateToAppHash(`#${destination}`)
      return
    }
    if (Object.hasOwn(projectRoutes, title)) {
      setDialog(null)
      const destination = `/project?focus=${projectRoutes[title]}`
      if (window.location.hash === `#${destination}` && getPage() !== 'notFound') {
        requestAnimationFrame(() => { const section = document.getElementById(`project-${projectRoutes[title]}`); section?.scrollIntoView({ block: 'start', behavior: 'instant' }); section?.focus({ preventScroll: true }) })
      } else navigateToAppHash(`#${destination}`)
      return
    }
    if (title === '부산 행사 캘린더' || title === '행사 일정' || title === '통합캘린더' || title === '주간행사일정') {
      setDialog(null)
      if (getPage() !== 'notFound') setPage('events')
      navigateToAppHash('#/events')
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (Object.hasOwn(reportRoutes, title)) {
      setDialog(null)
      if (getPage() !== 'notFound') setPage('reports')
      navigateToAppHash(`#/reports?focus=${reportRoutes[title]}`)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (title === '전체 방문 현황') {
      setDialog(null)
      if (getPage() !== 'notFound') setPage('visitors')
      navigateToAppHash('#/visitors')
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (title === '사이트맵' || title === '관계자 로그인') setDialog(title)
  }

  return <>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>본문 바로가기</a>
    <div className="print-header" hidden>
      <div className="print-header-top"><div className="print-brand"><img src="/brand/mapsosa-emblem-clear.png" alt="" width="28" height="28" /><strong>{SITE_NAME}</strong></div><strong ref={printTitle} /></div>
      <p className="print-header-meta">방문객 자료 기준 {visibleDataStatus?.asOf ? monthLabel(visibleDataStatus.asOf) : '확인 중'} · {visibleDataStatus ? visibleDataStatus.isMock ? '예시 자료' : '실제 자료' : '자료 확인 중'} · 출력 <time ref={printTime} /> · <span ref={printUrl} className="print-url" /></p>
      <p className="print-context" ref={printSelections} />
    </div>
    <header className="site-header">
      <div className="header-bar">
        <Logo />
        <nav className="main-navigation" aria-label="주 메뉴" ref={navigation} onMouseLeave={() => setActiveMenu(null)} onBlur={event => { if (!navigation.current?.contains(event.relatedTarget)) setActiveMenu(null) }}>
          <div className="navigation-inner">
            {menus.map((menu, index) => {
              const current = page === menu.page && (menu.page !== 'visitors' || menu.title === menus.find(item => item.page === 'visitors')?.title) && (menu.title !== '주간행사일정' || activeMenu === index)
              return <button key={menu.title} ref={element => { menuButtons.current[index] = element }} type="button" className={`navigation-button${current ? ' current' : ''}${activeMenu === index ? ' active' : ''}`} aria-current={current ? 'page' : undefined} aria-expanded={activeMenu === index} aria-controls="mega-menu" onMouseEnter={() => setActiveMenu(index)} onFocus={() => setActiveMenu(index)} onClick={() => menu.title === '부산시 관계자' ? openDialog('관계자 로그인') : menu.page === 'events' ? openDialog(menu.title) : setActiveMenu(activeMenu === index ? null : index)}>{menu.title}{menu.soon && <span className="navigation-soon">예정</span>}</button>
            })}
          </div>
          <div className="mega-menu" id="mega-menu" hidden={activeMenu === null}>
            <div className="mega-columns">
              {menus.map((menu, index) => <div className={`mega-column${activeMenu === index ? ' active' : ''}`} key={menu.title} onMouseEnter={() => setActiveMenu(index)}>
                <p className="mega-lead">{menu.lead}</p>
                {menu.items.map(item => pendingMenus.has(item) && menu.title !== '부산시 관계자'
                  ? <span className="mega-item pending" key={item}>{item}<span className="dropdown-pending">준비 중</span></span>
                  : <button className={`mega-item${pendingMenus.has(item) ? ' pending' : ''}`} type="button" key={item} onClick={() => openDialog(menu.title === '부산시 관계자' ? '관계자 로그인' : item)}>{itemLabels[item] || item}{pendingMenus.has(item) && <span className="dropdown-pending">준비 중</span>}</button>)}
              </div>)}
            </div>
          </div>
        </nav>
        <div className="header-actions">
          {/* FR-01 로그인 자리. 실제 로그인은 FR-10(11/26~, 황지원)에서 연결 */}
          <button className="login-button" type="button" onClick={() => openDialog('관계자 로그인')}>로그인</button>
        </div>
      </div>
    </header>
    <main className="dashboard-main" id="main-content" tabIndex={-1} aria-label={page === 'notFound' ? '잘못된 주소 안내' : '대시보드'} onClick={() => setActiveMenu(null)}>
      {page === 'notFound' ? <NotFound key={pageHash} requestedAddress={`${window.location.pathname}${window.location.search}${pageHash}`} onOpenSitemap={() => openDialog('사이트맵')} /> : page === 'events' ? <EventCalendarPage /> : page === 'reports' ? <AnalysisReport key={pageHash} initialFocus={reportFocus(pageHash)} /> : page === 'project' ? <ProjectIntro focus={projectFocus(pageHash)} navigationKey={pageHash} /> : page === 'visitors' ? <VisitorOverview focus={visitorFocus(pageHash)} navigationKey={pageHash} onDataStatus={setVisitorDataStatus} /> : page === 'countries' ? <CountryTourism focus={countryFocus(pageHash)} country={countryCode(pageHash)} navigationKey={pageHash} onOpen={openDialog} /> : page === 'outlook' ? <ForecastOutlook focus={outlookFocus(pageHash)} navigationKey={pageHash} /> : <DashboardHome touristTab={touristTab} onTouristTabChange={setTouristTab} />}
    </main>
    <Footer onOpen={openDialog} dataStatus={visibleDataStatus} />
    <DataChatbot />
    {dialog && <div className="modal-backdrop" onClick={() => setDialog(null)}>
      <section className={`modal${dialog === '관계자 로그인' ? ' modal-small' : ''}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal-heading"><h1 id="dialog-title">{dialog}</h1><button autoFocus aria-label="닫기" onClick={() => setDialog(null)}><Icon name="close" /></button></div>
        {dialog === '관계자 로그인' && <div className="login-notice"><p>부산시 관계자 로그인은 준비 중입니다.</p><p className="login-notice-sub">지금은 로그인 없이 모든 화면을 볼 수 있습니다.</p><button type="button" className="login-notice-close" onClick={() => setDialog(null)}>확인</button></div>}
        {dialog === '사이트맵' && <div className="sitemap">{sitemapGroups.map(([title, items]) => <div key={title}><h2>{title}</h2>{items.map((item) => pendingMenus.has(item) ? <span className="sitemap-pending" key={item}>{item} (준비 중)</span> : <button key={item} onClick={() => openDialog(item)}>{itemLabels[item] || item}</button>)}</div>)}</div>}
      </section>
    </div>}
  </>
}
export default App
