// 收藏库与首页共用的展示形态：card | list
export function normalizeView(value) {
  return value === 'list' ? 'list' : 'card'
}

// 默认卡片时不带参数，保持地址栏干净
export function withViewQuery(query, value) {
  const next = { ...query }
  if (value === 'list') next.view = 'list'
  else delete next.view
  return next
}
