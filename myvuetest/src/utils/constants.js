export const TYPES = [
  { key: 'book', label: '图书', emoji: '📖', hue: 258 },
  { key: 'movie', label: '影视', emoji: '🎬', hue: 212 },
  { key: 'music', label: '音乐', emoji: '🎵', hue: 32 },
]

export const STATUSES = [
  { key: 'wish', label: '想看', emoji: '🌱', color: '#f5a524' },
  { key: 'doing', label: '在看', emoji: '🔥', color: '#4f8cff' },
  { key: 'done', label: '看完', emoji: '✅', color: '#2fbf71' },
]

<<<<<<< HEAD
// 不同载体的状态说法：书是读，影视是看，音乐是听
=======
// 不同载体用不同的进度说法：书是读，影视是看，音乐是听
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
export const STATUS_LABELS = {
  book: { wish: '想读', doing: '在读', done: '读完' },
  movie: { wish: '想看', doing: '在看', done: '看完' },
  music: { wish: '想听', doing: '在听', done: '听完' },
}

// 混合类型（收藏库全部、统计页）没有具体载体，用中性说法
export const GENERIC_STATUS_LABELS = {
  wish: '未开始',
  doing: '进行中',
  done: '已完成',
}

export const SORTS = [
  { key: 'recent', label: '最近添加' },
  { key: 'rating', label: '评分最高' },
  { key: 'title', label: '标题排序' },
]

export function typeMeta(key) {
  return TYPES.find((item) => item.key === key) || TYPES[0]
}

export function statusMeta(key, type) {
  const base = STATUSES.find((item) => item.key === key) || STATUSES[0]
  const labels = STATUS_LABELS[type] || GENERIC_STATUS_LABELS
  return { ...base, label: labels[base.key] || base.label }
}
