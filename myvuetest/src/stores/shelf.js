import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { itemsApi } from '@/api/items'
import { statsApi } from '@/api/stats'
import { STATUSES, TYPES, GENERIC_STATUS_LABELS } from '@/utils/constants'

export const PAGE_SIZE = 12

function emptySummary() {
  return {
    total: 0,
    done: 0,
    doing: 0,
    wish: 0,
    avgRating: 0,
    ratedCount: 0,
    dataSizeBytes: 0,
<<<<<<< HEAD
    trashCount: 0,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    typeStats: [],
    statusStats: [],
    ratingStats: [],
    monthlyStats: [],
  }
}

function countOf(rows, key) {
  return rows.find((row) => row.key === key)?.count || 0
}

function toPayload(payload) {
  return {
    title: payload.title,
    type: payload.type,
    creator: payload.creator || '',
    year: payload.year === '' || payload.year === null || payload.year === undefined
      ? null
      : Number(payload.year),
    status: payload.status,
    rating: Number(payload.rating) || 0,
    note: payload.note || '',
    tags: Array.isArray(payload.tags) ? payload.tags : [],
  }
}

export const useShelfStore = defineStore('shelf', () => {
  const items = ref([])
  const pagination = ref({ page: 1, size: PAGE_SIZE, total: 0, totalPages: 0 })
  const summary = ref(emptySummary())
  const recentItems = ref([])
<<<<<<< HEAD
  const trashItems = ref([])
  const loading = ref(false)
  const loadingMore = ref(false)
  const trashLoading = ref(false)
=======
  const loading = ref(false)
  const loadingMore = ref(false)
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  const error = ref('')
  const lastQuery = ref({ keyword: '', type: 'all', status: 'all', sort: 'recent' })

  const total = computed(() => summary.value.total)
  const doneCount = computed(() => summary.value.done)
  const doingCount = computed(() => summary.value.doing)
  const wishCount = computed(() => summary.value.wish)
  const ratedCount = computed(() => summary.value.ratedCount)
  const dataSizeBytes = computed(() => summary.value.dataSizeBytes)
<<<<<<< HEAD
  const trashCount = computed(() => summary.value.trashCount)
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  const avgRating = computed(() => summary.value.avgRating.toFixed(1))
  const monthlyStats = computed(() => summary.value.monthlyStats)
  const ratingStats = computed(() => summary.value.ratingStats)

  const typeStats = computed(() =>
    TYPES.map((type) => ({ ...type, count: countOf(summary.value.typeStats, type.key) })),
  )

  // 书架筛选与统计图例属于混合类型场景，用中性状态文案
  const statusStats = computed(() =>
    STATUSES.map((status) => ({
      ...status,
      label: GENERIC_STATUS_LABELS[status.key],
      count: countOf(summary.value.statusStats, status.key),
    })),
  )

  const hasMore = computed(() => items.value.length < pagination.value.total)

  async function loadSummary() {
    try {
      summary.value = await statsApi.summary()
    } catch (err) {
      error.value = err.message
    }
  }

  async function loadRecent(limit = 6) {
    try {
      const data = await itemsApi.list({ sort: 'recent', page: 1, size: limit })
      recentItems.value = data.items
    } catch (err) {
      error.value = err.message
    }
  }

  async function loadItems(filters = lastQuery.value, { append = false } = {}) {
    const query = {
      keyword: (filters.keyword || '').trim(),
      type: filters.type || 'all',
      status: filters.status || 'all',
      sort: filters.sort || 'recent',
    }
    lastQuery.value = query

    const page = append ? pagination.value.page + 1 : 1
    if (append) loadingMore.value = true
    else loading.value = true
    error.value = ''

    try {
      const data = await itemsApi.list({
        keyword: query.keyword || undefined,
        type: query.type === 'all' ? undefined : query.type,
        status: query.status === 'all' ? undefined : query.status,
        sort: query.sort,
        page,
        size: PAGE_SIZE,
      })

      items.value = append ? [...items.value, ...data.items] : data.items
      pagination.value = data.pagination
    } catch (err) {
      error.value = err.message
      if (!append) {
        items.value = []
        pagination.value = { page: 1, size: PAGE_SIZE, total: 0, totalPages: 0 }
      }
    } finally {
      loading.value = false
      loadingMore.value = false
    }
  }

  function loadMore() {
    return loadItems(lastQuery.value, { append: true })
  }

  async function refresh() {
    await Promise.all([loadSummary(), loadRecent(6)])
  }

  async function fetchItem(id) {
    return itemsApi.get(id)
  }

  async function addItem(payload) {
    const item = await itemsApi.create(toPayload(payload))
    await refresh()
    return item
  }

  async function updateItem(id, patch) {
    const item = await itemsApi.update(id, patch)
    const index = items.value.findIndex((entry) => entry.id === id)
    if (index >= 0) items.value[index] = item
    const recentIndex = recentItems.value.findIndex((entry) => entry.id === id)
    if (recentIndex >= 0) recentItems.value[recentIndex] = item
    await loadSummary()
    return item
  }

  async function removeItem(id) {
    await itemsApi.remove(id)
    items.value = items.value.filter((entry) => entry.id !== id)
    recentItems.value = recentItems.value.filter((entry) => entry.id !== id)
    pagination.value = {
      ...pagination.value,
      total: Math.max(0, pagination.value.total - 1),
    }
    await loadSummary()
  }

<<<<<<< HEAD
  async function loadTrash() {
    trashLoading.value = true
    try {
      const data = await itemsApi.trash()
      trashItems.value = data.items
    } finally {
      trashLoading.value = false
    }
  }

  async function restoreItem(id) {
    const item = await itemsApi.restore(id)
    trashItems.value = trashItems.value.filter((entry) => entry.id !== id)
    await refresh()
    return item
  }

  async function deletePermanently(id) {
    await itemsApi.removePermanently(id)
    trashItems.value = trashItems.value.filter((entry) => entry.id !== id)
    await loadSummary()
  }

  async function emptyTrash() {
    const result = await itemsApi.emptyTrash()
    trashItems.value = []
    await loadSummary()
    return result.deleted
  }

  async function resetData() {
    const result = await itemsApi.reset()
    trashItems.value = []
=======
  async function resetData() {
    const result = await itemsApi.reset()
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    await refresh()
    return result.imported
  }

  async function clearData() {
    const result = await itemsApi.clear()
    items.value = []
<<<<<<< HEAD
    trashItems.value = []
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    pagination.value = { page: 1, size: PAGE_SIZE, total: 0, totalPages: 0 }
    await refresh()
    return result.deleted
  }

  async function importData(list) {
    const result = await itemsApi.importAll(list)
    await refresh()
    return result.imported
  }

  async function exportData() {
    const list = await itemsApi.exportAll()
    return JSON.stringify(list, null, 2)
  }

  function randomItem() {
    return itemsApi.random()
  }

  function recent(limit = 4) {
    return recentItems.value.slice(0, limit)
  }

  return {
    items,
    pagination,
    summary,
    recentItems,
<<<<<<< HEAD
    trashItems,
    loading,
    loadingMore,
    trashLoading,
=======
    loading,
    loadingMore,
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    error,
    total,
    doneCount,
    doingCount,
    wishCount,
    ratedCount,
    dataSizeBytes,
<<<<<<< HEAD
    trashCount,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    avgRating,
    typeStats,
    statusStats,
    monthlyStats,
    ratingStats,
    hasMore,
    loadSummary,
    loadRecent,
    loadItems,
    loadMore,
    fetchItem,
    addItem,
    updateItem,
    removeItem,
<<<<<<< HEAD
    loadTrash,
    restoreItem,
    deletePermanently,
    emptyTrash,
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    resetData,
    clearData,
    importData,
    exportData,
    randomItem,
    recent,
  }
})
