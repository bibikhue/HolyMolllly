import { useEffect, useRef, useState } from 'react'
import { inquiryRequest, inquiryTags } from '../data/inquiryApi.js'
import './InquiryBoard.css'

const dateText = value => new Date(value).toLocaleDateString('ko-KR')

function PasswordInput({ id, name, label, autoComplete, disabled, value, onChange, describedBy, invalid }) {
  const [visible, setVisible] = useState(false)
  return <div className="inquiry-password-field">
    <input id={id} name={name} type={visible ? 'text' : 'password'} required minLength={8} maxLength={128} autoComplete={autoComplete} value={value} onChange={onChange} aria-describedby={describedBy} aria-invalid={invalid || undefined} />
    <button type="button" className="inquiry-password-toggle" aria-label={`${label} ${visible ? '숨기기' : '보기'}`} aria-pressed={visible} aria-controls={id} disabled={disabled} onClick={() => setVisible(value => !value)}>{visible ? '숨기기' : '보기'}</button>
  </div>
}

function SearchHighlight({ text, query }) {
  if (!query) return text
  const escaped = query.normalize('NFC').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.normalize('NFC').split(new RegExp(`(${escaped})`, 'giu')).map((part, index) =>
    index % 2 === 1 ? <mark className="inquiry-search-highlight" key={index}>{part}</mark> : part)
}

function InquiryDialog({ kind, post, onClose, onRegistered, onUnlocked, onLogin, onUpdated, onDeleted, onPasswordChanged }) {
  const ref = useRef(null)
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const passwordReady = currentPassword.length >= 8 && newPassword.length >= 8 &&
    newPassword === confirmPassword && currentPassword !== newPassword
  const passwordMessage = !confirmPassword ? '' : newPassword.length < 8
    ? '새 비밀번호는 8자 이상 입력해 주세요.'
    : newPassword !== confirmPassword ? '새 비밀번호가 일치하지 않습니다.'
    : currentPassword === newPassword ? '기존 비밀번호와 다른 새 비밀번호를 입력해 주세요.'
    : '새 비밀번호가 일치합니다.'
  const passwordMatches = Boolean(confirmPassword && newPassword.length >= 8 && newPassword === confirmPassword && currentPassword !== newPassword)
  const editable = kind === 'write' || kind === 'edit'
  const title = kind === 'write' ? '문의 작성' : kind === 'edit' ? '문의 수정' : kind === 'delete' ? '문의 삭제' : kind === 'password' ? '비밀번호 변경' : kind === 'login' ? '문의 관리자 로그인' : '문의 비밀번호 확인'
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  function close() {
    if (busy) return
    if (editable && dirty && !window.confirm('작성 중인 내용을 버리고 닫을까요?')) return
    onClose()
  }
  async function submit(event) {
    event.preventDefault()
    if (busy || (kind === 'password' && !passwordReady)) return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    if (kind === 'password') {
      if (fields.new_password !== fields.confirm_password) { setError('새 비밀번호와 확인 입력이 일치하지 않습니다.'); return }
      if (fields.password === fields.new_password) { setError('기존 비밀번호와 다른 새 비밀번호를 입력해 주세요.'); return }
    }
    setBusy(true)
    setError('')
    try {
      if (kind === 'write') {
        await inquiryRequest('/items', { method: 'POST', body: fields })
        onRegistered()
      } else if (kind === 'edit') {
        const detail = await inquiryRequest(`/items/${post.id}`, { method: 'PUT', body: fields })
        onUpdated(detail)
      } else if (kind === 'delete') {
        await inquiryRequest(`/items/${post.id}`, { method: 'DELETE', body: fields })
        onDeleted()
      } else if (kind === 'password') {
        await inquiryRequest(`/items/${post.id}/password`, { method: 'PUT', body: fields })
        onPasswordChanged()
      } else if (kind === 'login') {
        await inquiryRequest('/admin/login', { method: 'POST', body: fields })
        onLogin()
      } else {
        const detail = await inquiryRequest(`/items/${post.id}/unlock`, { method: 'POST', body: fields })
        onUnlocked(detail)
      }
    } catch (failure) { setError(failure.message); setBusy(false) }
  }
  return <dialog ref={ref} className="inquiry-dialog" aria-labelledby="inquiry-dialog-title" onCancel={event => { event.preventDefault(); close() }}>
    <div className="inquiry-dialog-heading"><h2 id="inquiry-dialog-title">{title}</h2><button type="button" aria-label="닫기" disabled={busy} onClick={close}>×</button></div>
    {editable && <p className="inquiry-help">제목과 닉네임은 공개됩니다. 질문 내용과 답변은 비밀번호로 확인합니다.</p>}
    {kind === 'edit' && post.answer && <p className="inquiry-help">기존 관리자 답변은 유지되며 문의 수정일이 표시됩니다.</p>}
    {kind === 'delete' && <p className="inquiry-help">‘{post.title}’ 문의와 연결된 답변을 삭제합니다. 삭제하면 복구할 수 없습니다.</p>}
    {kind === 'unlock' && <p className="inquiry-help">문의 작성 시 설정한 비밀번호를 입력해 주세요.</p>}
    {kind === 'password' && <p className="inquiry-help">변경 후에는 새 비밀번호로 문의를 다시 확인해 주세요.</p>}
    <form className="inquiry-form" onSubmit={submit} onChange={() => { setDirty(true); if (kind === 'password') setError('') }}>
      {editable && <>
        <label htmlFor="inquiry-title">제목</label><input id="inquiry-title" name="title" required maxLength={100} defaultValue={kind === 'edit' ? post.title : ''} />
        <label htmlFor="inquiry-content">질문 내용</label><textarea id="inquiry-content" name="content" required maxLength={2000} rows={6} defaultValue={kind === 'edit' ? post.content : ''} />
        <label htmlFor="inquiry-author">작성자 (닉네임)</label><input id="inquiry-author" name="author" required maxLength={30} autoComplete="off" defaultValue={kind === 'edit' ? post.author : ''} />
      </>}
      {kind === 'login' && <><label htmlFor="inquiry-username">관리자 아이디</label><input id="inquiry-username" name="username" required maxLength={100} autoComplete="username" /></>}
      <label htmlFor="inquiry-password">{kind === 'password' ? '기존 비밀번호' : '비밀번호'}{kind === 'write' ? ' (8자 이상)' : ''}</label>
      <PasswordInput id="inquiry-password" name="password" label={kind === 'password' ? '기존 비밀번호' : '비밀번호'} disabled={busy} value={kind === 'password' ? currentPassword : undefined} onChange={kind === 'password' ? event => setCurrentPassword(event.target.value) : undefined} autoComplete={kind === 'write' ? 'new-password' : kind === 'login' || kind === 'password' ? 'current-password' : 'off'} />
      {kind === 'password' && <>
        <label htmlFor="inquiry-new-password">새 비밀번호 (8자 이상)</label><PasswordInput id="inquiry-new-password" name="new_password" label="새 비밀번호" disabled={busy} autoComplete="new-password" value={newPassword} onChange={event => setNewPassword(event.target.value)} describedBy="inquiry-password-status" />
        <label htmlFor="inquiry-confirm-password">새 비밀번호 확인</label><PasswordInput id="inquiry-confirm-password" name="confirm_password" label="새 비밀번호 확인" disabled={busy} autoComplete="new-password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} describedBy="inquiry-password-status" invalid={Boolean(confirmPassword && !passwordMatches)} />
        <p id="inquiry-password-status" className={`inquiry-password-status${passwordMatches ? ' is-match' : ''}`} role="status">{passwordMessage}</p>
      </>}
      {kind === 'write' && <p className="inquiry-help">비밀번호는 분실 시 찾을 수 없습니다. 제목·닉네임에 개인정보를 적지 마세요.</p>}
      {error && <p className="inquiry-error" role="alert">{error}</p>}
      <div className="inquiry-actions"><button type="button" disabled={busy} onClick={close}>취소</button><button className={kind === 'delete' ? 'inquiry-delete' : 'inquiry-primary'} disabled={busy || (kind === 'password' && !passwordReady)}>{busy ? '처리 중…' : kind === 'write' ? '등록' : kind === 'edit' ? '수정 저장' : kind === 'delete' ? '삭제' : kind === 'password' ? '변경 저장' : kind === 'login' ? '로그인' : '확인'}</button></div>
    </form>
  </dialog>
}

function InquiryTags({ tags = [] }) {
  const selected = inquiryTags.filter(tag => tags.includes(tag.id))
  return <div className="inquiry-tags" aria-label="문의 태그">{selected.length
    ? selected.map(tag => <span className={`inquiry-tag inquiry-tag-${tag.id}`} key={tag.id}>{tag.label}</span>)
    : <span className="inquiry-tag inquiry-tag-empty">미분류</span>}</div>
}

function InquiryTagEditor({ post, onSaved, onExpired }) {
  const [selected, setSelected] = useState(post.tags || [])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  async function save(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const detail = await inquiryRequest(`/admin/items/${post.id}/tags`, { method: 'PUT', body: { tags: selected } })
      onSaved(detail)
      setNotice('태그를 저장했습니다.')
    } catch (failure) {
      if (failure.status === 401) onExpired()
      else setError(failure.message)
    } finally { setBusy(false) }
  }
  return <form className="inquiry-tag-editor" onSubmit={save}>
    <fieldset disabled={busy}><legend>문의 태그 편집</legend>
      <p className="inquiry-help">여러 개를 선택할 수 있습니다.</p>
      <div className="inquiry-tag-options">{inquiryTags.map(tag => <label key={tag.id}>
        <input type="checkbox" checked={selected.includes(tag.id)} onChange={event => {
          setSelected(values => event.target.checked ? [...values, tag.id] : values.filter(value => value !== tag.id))
          setNotice('')
        }} />{tag.label}</label>)}</div>
    </fieldset>
    {error && <p className="inquiry-error" role="alert">{error}</p>}
    <p className="inquiry-notice" role="status">{notice}</p>
    <div className="inquiry-actions"><button type="submit" disabled={busy}>{busy ? '저장 중…' : '태그 저장'}</button></div>
  </form>
}

function InquiryDetail({ post, admin, onBack, onAnswered, onTagsSaved, onExpired, onOwnerAction }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  async function save(event) {
    event.preventDefault()
    if (busy) return
    const content = new FormData(event.currentTarget).get('content')
    setBusy(true)
    setError('')
    try {
      const result = await inquiryRequest(`/admin/items/${post.id}/answer`, { method: 'PUT', body: { content } })
      onAnswered(result)
      setNotice('답변을 저장했습니다.')
    } catch (failure) {
      if (failure.status === 401) onExpired()
      else setError(failure.message)
    } finally { setBusy(false) }
  }
  return <article className="inquiry-detail" aria-labelledby="inquiry-detail-title">
    <button type="button" className="inquiry-back" onClick={onBack}>← 문의 목록</button>
    <header><h2 id="inquiry-detail-title" tabIndex={-1}>{post.title}</h2><p className="inquiry-meta">{post.author} · <time dateTime={post.created_at}>{dateText(post.created_at)}</time></p>
      <InquiryTags tags={post.tags} />
      {post.answer && post.updated_at && <p className="inquiry-meta inquiry-updated">문의 수정일: <time dateTime={post.updated_at}>{new Date(post.updated_at).toLocaleString('ko-KR')}</time></p>}
    </header>
    <section><h3>질문 내용</h3><p className="inquiry-body">{post.content}</p></section>
    <section className="inquiry-answer"><h3>관리자 답변</h3>{post.answer ? <><p className="inquiry-body">{post.answer}</p><p className="inquiry-meta"><time dateTime={post.answered_at}>{dateText(post.answered_at)}</time></p></> : <p className="inquiry-help">답변을 기다리고 있습니다.</p>}</section>
    {!admin && <div className="inquiry-actions inquiry-owner-actions"><button type="button" onClick={() => onOwnerAction('edit')}>문의 수정</button><button type="button" onClick={() => onOwnerAction('password')}>비밀번호 변경</button><button type="button" className="inquiry-delete" onClick={() => onOwnerAction('delete')}>문의 삭제</button></div>}
    {admin && <InquiryTagEditor post={post} onSaved={onTagsSaved} onExpired={onExpired} />}
    {admin && <form className="inquiry-form" onSubmit={save}>
      <label htmlFor="inquiry-answer-content">{post.answer ? '답변 수정' : '답변 작성'}</label>
      <textarea id="inquiry-answer-content" name="content" required maxLength={2000} rows={6} defaultValue={post.answer} />
      {error && <p className="inquiry-error" role="alert">{error}</p>}
      <p role="status" className="inquiry-notice">{notice}</p>
      <div className="inquiry-actions"><button className="inquiry-primary" disabled={busy}>{busy ? '저장 중…' : '답변 저장'}</button></div>
    </form>}
  </article>
}

export default function InquiryBoard() {
  const [result, setResult] = useState({ items: [], total: 0, page: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [tag, setTag] = useState('all')
  const [revision, setRevision] = useState(0)
  const [admin, setAdmin] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [detail, setDetail] = useState(null)
  const [opening, setOpening] = useState(false)
  const mainRef = useRef(null)
  useEffect(() => {
    const controller = new AbortController()
    inquiryRequest(`/items?page=${page}&q=${encodeURIComponent(query)}&status=${status}&tag=${tag}`, { signal: controller.signal })
      .then(data => { setResult(data); setError('') })
      .catch(failure => { if (failure.name !== 'AbortError') setError(failure.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [page, query, status, tag, revision])
  useEffect(() => {
    let active = true
    function checkSession() {
      inquiryRequest('/admin/session').then(data => {
        if (active) {
          setAdmin(data.authenticated)
          if (!data.authenticated) setDetail(current => current?.adminView ? null : current)
        }
      }).catch(() => { if (active) { setAdmin(false); setDetail(current => current?.adminView ? null : current) } })
    }
    checkSession()
    window.addEventListener('focus', checkSession)
    const timer = window.setInterval(checkSession, 60000)
    return () => { active = false; window.removeEventListener('focus', checkSession); window.clearInterval(timer) }
  }, [])
  useEffect(() => {
    if (detail) document.getElementById('inquiry-detail-title')?.focus()
  }, [detail])
  function refresh() { setLoading(true); setRevision(value => value + 1) }
  function back() { setDetail(null); mainRef.current?.focus({ preventScroll: true }) }
  function expired() { setAdmin(false); setDetail(null); setNotice('관리자 로그인이 만료되었습니다. 다시 로그인해 주세요.') }
  async function open(post) {
    if (!admin) { setDialog({ kind: 'unlock', post }); return }
    setOpening(true)
    setError('')
    try { setDetail({ ...await inquiryRequest(`/admin/items/${post.id}`), adminView: true }) }
    catch (failure) { if (failure.status === 401) expired(); else setError(failure.message) }
    finally { setOpening(false) }
  }
  async function logout() {
    try { await inquiryRequest('/admin/logout', { method: 'POST' }); setAdmin(false); setDetail(null); setNotice('로그아웃했습니다.') }
    catch (failure) { setError(failure.message) }
  }
  const pages = Math.max(1, Math.ceil(result.total / 5))
  const start = Math.max(1, Math.min(result.page - 2, pages - 4))
  const pageNumbers = Array.from({ length: Math.min(5, pages) }, (_, index) => start + index)
  function changePage(next) { setLoading(true); setPage(next); mainRef.current?.focus({ preventScroll: true }) }
  return <section className="inquiry-page project-content-shell project-detail-section" id="project-inquiry" tabIndex={-1} aria-labelledby="inquiry-page-title" ref={mainRef}>
    <header className="inquiry-heading"><div><p className="faq-eyebrow">이용 안내</p><h1 id="inquiry-page-title">1:1 문의하기</h1></div>
      <div className="inquiry-heading-actions"><a href="#/project?focus=faq">FAQ 보기</a><button type="button" className="inquiry-primary" onClick={() => setDialog({ kind: 'write' })}>문의하기</button></div>
    </header>
    <div className="inquiry-admin-bar">{admin ? <><span>관리자</span><button type="button" onClick={logout}>로그아웃</button></> : <button type="button" onClick={() => setDialog({ kind: 'login' })}>관리자 로그인</button>}</div>
    <p role="status" className="inquiry-notice">{notice}</p>
    {detail ? <InquiryDetail key={detail.id} post={detail} admin={admin && detail.adminView} onBack={back} onExpired={expired} onOwnerAction={kind => setDialog({ kind, post: detail })} onTagsSaved={value => { setDetail({ ...value, adminView: true }); refresh() }} onAnswered={value => { setDetail({ ...value, adminView: true }); refresh() }} /> : <>
      <div className="inquiry-list-heading"><h2>문의 내역 <span>({result.total}건)</span></h2></div>
      <div className="inquiry-filter-bar"><nav className="inquiry-status-filters" aria-label="문의 답변 상태 필터">
        {[['all', '전체'], ['pending', '답변 대기'], ['answered', '답변 완료']].map(([value, label]) => <button type="button" key={value} aria-pressed={status === value} onClick={() => {
          if (status === value) return
          setLoading(true)
          setStatus(value)
          setPage(1)
        }}>{label} <span className="inquiry-filter-count">({result.counts?.[value] ?? '…'})</span></button>)}
      </nav>
      <div className="inquiry-tag-filter"><label htmlFor="inquiry-tag-filter">문의 태그</label><select id="inquiry-tag-filter" value={tag} onChange={event => { setLoading(true); setTag(event.target.value); setPage(1) }}>
        <option value="all">전체 태그 ({loading ? '…' : result.tag_counts?.all ?? '…'}건)</option><option value="untagged">미분류 ({loading ? '…' : result.tag_counts?.untagged ?? '…'}건)</option>{inquiryTags.map(item => <option key={item.id} value={item.id}>{item.label} ({loading ? '…' : result.tag_counts?.[item.id] ?? '…'}건)</option>)}
      </select></div></div>
      <form role="search" aria-label="문의 검색" className="inquiry-search" onSubmit={event => { event.preventDefault(); setLoading(true); setQuery(searchInput.trim()); setPage(1); setRevision(value => value + 1) }}>
        <label htmlFor="inquiry-search">제목·닉네임 검색</label><div><input id="inquiry-search" type="search" value={searchInput} maxLength={100} onChange={event => setSearchInput(event.target.value)} placeholder="검색어를 입력하세요" /><button type="submit" disabled={loading}>검색</button><button type="button" onClick={() => { setSearchInput(''); setQuery(''); setPage(1); refresh() }}>초기화</button></div>
      </form>
      {error && <div className="inquiry-error" role="alert"><p>{error}</p><button type="button" onClick={refresh}>다시 시도</button></div>}
      <div className="inquiry-table-wrap" aria-busy={loading}>
        <table className="inquiry-table"><caption className="visually-hidden">문의 목록: 제목, 작성자, 작성일, 답변 상태, 문의 내역보기</caption><thead><tr><th scope="col">제목</th><th scope="col">작성자</th><th scope="col">작성일</th><th scope="col">답변 상태</th><th scope="col"><span className="visually-hidden">열람</span></th></tr></thead><tbody>
          {!loading && !error && result.items.map(post => <tr key={post.id}><td><SearchHighlight text={post.title} query={query} /><InquiryTags tags={post.tags} /></td><td><SearchHighlight text={post.author} query={query} /></td><td><time dateTime={post.created_at}>{dateText(post.created_at)}</time></td><td className="inquiry-status-cell"><span className={`inquiry-status${post.has_answer ? ' inquiry-status-complete' : ''}`}>{post.has_answer ? '답변 완료' : '답변 대기'}</span></td><td><button type="button" disabled={loading || opening} aria-label={`${post.title} 문의 내역보기`} onClick={() => open(post)}>문의 내역보기</button></td></tr>)}
          {(loading || error || !result.items.length) && <tr><td colSpan={5} className="inquiry-empty">{loading ? '불러오는 중…' : error ? '문의 목록을 불러오지 못했습니다.' : status !== 'all' || tag !== 'all' || query ? '해당하는 문의가 없습니다.' : '등록된 문의가 없습니다.'}</td></tr>}
        </tbody></table>
      </div>
      {pages > 1 && !error && <nav className="inquiry-pagination" aria-label="문의 페이지 이동"><button type="button" disabled={loading || result.page === 1} onClick={() => changePage(result.page - 1)}>이전</button>{pageNumbers.map(number => <button type="button" key={number} disabled={loading} aria-current={result.page === number ? 'page' : undefined} onClick={() => changePage(number)}>{number}</button>)}<button type="button" disabled={loading || result.page === pages} onClick={() => changePage(result.page + 1)}>다음</button></nav>}
    </>}
    {dialog && <InquiryDialog {...dialog}
      onClose={() => setDialog(null)}
      onRegistered={() => { setDialog(null); setDetail(null); setSearchInput(''); setQuery(''); setStatus('all'); setTag('all'); setPage(1); refresh(); setNotice('문의를 등록했습니다. 목록에서 비밀번호로 내용을 확인할 수 있습니다.') }}
      onUnlocked={post => { setDialog(null); setDetail(post) }}
      onUpdated={post => { setDialog(null); setDetail(post); refresh(); setNotice('문의를 수정했습니다.') }}
      onDeleted={() => { setDialog(null); setDetail(null); setPage(1); refresh(); setNotice('문의를 삭제했습니다.') }}
      onPasswordChanged={() => { setDialog(null); setDetail(null); refresh(); setNotice('비밀번호를 변경했습니다. 새 비밀번호로 문의를 다시 확인해 주세요.') }}
      onLogin={() => { setDialog(null); setDetail(null); setAdmin(true); setNotice('관리자로 로그인했습니다.') }}
    />}
  </section>
}
