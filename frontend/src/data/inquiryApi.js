const BASE = '/api/v1/inquiry'
export const inquiryTags = [
  { id: 'service', label: '서비스 개선' },
  { id: 'map', label: '지도상 추가 데이터' },
  { id: 'info', label: '정보 안내' },
]

export async function inquiryRequest(path, { method = 'GET', body, signal } = {}) {
  let response
  try {
    response = await fetch(BASE + path, {
      method, signal, credentials: 'same-origin', cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-Inquiry-Request': '1' },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    })
  } catch (failure) {
    if (failure.name === 'AbortError') throw failure
    throw new Error('문의 서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.', { cause: failure })
  }
  let data
  try { data = await response.json() } catch { throw new Error('문의 서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.') }
  if (!response.ok) {
    const error = new Error(typeof data.detail === 'string' ? data.detail : '입력 내용을 확인해 주세요.')
    error.status = response.status
    throw error
  }
  return data
}
