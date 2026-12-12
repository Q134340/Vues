const BASE = '/api'

export class ApiError extends Error {
  constructor(message, { status, code, fields } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fields = fields || {}
  }
}

let unauthorizedHandler = null

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler
}

function buildUrl(path, params) {
  const url = new URL(`${BASE}${path}`, window.location.origin)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null || value === '') continue
      url.searchParams.set(key, value)
    }
  }
  return url
}

export async function request(path, { method = 'GET', body, params } = {}) {
  let response
  try {
    response = await fetch(buildUrl(path, params), {
      method,
      credentials: 'include',
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('无法连接服务器，请确认后端已启动', { code: 'NETWORK_ERROR' })
  }

  if (response.status === 204) return null

  const text = await response.text()
  let data = null
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = null
  }

  if (!response.ok) {
    const info = data?.error || {}
    if (response.status === 401 && !path.startsWith('/auth/me')) {
      unauthorizedHandler?.()
    }
    throw new ApiError(info.message || `请求失败（${response.status}）`, {
      status: response.status,
      code: info.code,
      fields: info.fields,
    })
  }

  return data
}

export const http = {
  get(path, params) {
    return request(path, { params })
  },
  post(path, body) {
    return request(path, { method: 'POST', body })
  },
  patch(path, body) {
    return request(path, { method: 'PATCH', body })
  },
  del(path) {
    return request(path, { method: 'DELETE' })
  },
}
