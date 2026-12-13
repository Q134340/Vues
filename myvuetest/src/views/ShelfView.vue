<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShelfStore } from '@/stores/shelf'
import MediaCard from '@/components/MediaCard.vue'
<<<<<<< HEAD
import MediaRow from '@/components/MediaRow.vue'
import ViewSwitch from '@/components/ViewSwitch.vue'
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
import BaseModal from '@/components/BaseModal.vue'
import EmptyState from '@/components/EmptyState.vue'
import StarRating from '@/components/StarRating.vue'
import { SORTS, STATUSES, TYPES, statusMeta } from '@/utils/constants'
<<<<<<< HEAD
import { parseTags } from '@/utils/tags'
import { normalizeView, withViewQuery } from '@/utils/view'
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

const store = useShelfStore()
const route = useRoute()
const router = useRouter()

function normalizeType(value) {
  return TYPES.some((type) => type.key === value) ? value : 'all'
}

<<<<<<< HEAD
const keyword = ref(typeof route.query.keyword === 'string' ? route.query.keyword : '')
const debouncedKeyword = ref(keyword.value)
const selectedType = ref(normalizeType(route.query.type))
const selectedStatus = ref('all')
const sortBy = ref('recent')
const viewMode = ref(normalizeView(route.query.view))
=======
const keyword = ref('')
const debouncedKeyword = ref('')
const selectedType = ref(normalizeType(route.query.type))
const selectedStatus = ref('all')
const sortBy = ref('recent')
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
const showAdd = ref(false)
const formError = ref('')
const submitting = ref(false)

let searchTimer
watch(keyword, (value) => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    debouncedKeyword.value = value.trim()
  }, 250)
})

watch(
  () => route.query.type,
  (value) => {
    selectedType.value = normalizeType(value)
  },
)

<<<<<<< HEAD
watch(
  () => route.query.keyword,
  (value) => {
    const next = typeof value === 'string' ? value : ''
    if (next === debouncedKeyword.value) return
    keyword.value = next
    debouncedKeyword.value = next
  },
)

watch(
  () => route.query.view,
  (value) => {
    viewMode.value = normalizeView(value)
  },
)

// 视图记在 URL 上：刷新、前进后退和分享链接都能保持，不写浏览器存储
watch(viewMode, (value) => {
  if (normalizeView(route.query.view) === value) return
  router.replace({ name: 'shelf', query: withViewQuery(route.query, value) })
})

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
watch(selectedType, (value) => {
  if (normalizeType(route.query.type) === value) return
  const query = { ...route.query }
  if (value === 'all') delete query.type
  else query.type = value
  router.replace({ name: 'shelf', query })
})

onBeforeUnmount(() => clearTimeout(searchTimer))

const typeOptions = computed(() => [
  { key: 'all', label: '全部', emoji: '✨', count: store.total },
  ...store.typeStats.map((type) => ({
    key: type.key,
    label: type.label,
    emoji: type.emoji,
    count: type.count,
  })),
])

const statusOptions = computed(() => [
  { key: 'all', label: '全部', count: store.total },
  ...store.statusStats.map((status) => ({
    key: status.key,
    label: status.label,
    count: status.count,
  })),
])

// 添加表单里的状态选项，按所选类型显示对应说法（书想读/在读/读完，影视想看/在看/看完，音乐想听/在听/听完）
const formStatusOptions = computed(() =>
  STATUSES.map((status) => ({
    ...status,
    label: statusMeta(status.key, form.value.type).label,
  })),
)

function currentFilters() {
  return {
    keyword: debouncedKeyword.value,
    type: selectedType.value,
    status: selectedStatus.value,
    sort: sortBy.value,
  }
}

watch([debouncedKeyword, selectedType, selectedStatus, sortBy], () => {
  store.loadItems(currentFilters())
})

onMounted(() => {
  store.loadSummary()
  store.loadItems(currentFilters())
})

const hasFilters = computed(
  () =>
    keyword.value.trim() !== '' ||
    selectedType.value !== 'all' ||
    selectedStatus.value !== 'all',
)

function clearFilters() {
  keyword.value = ''
  debouncedKeyword.value = ''
  selectedType.value = 'all'
  selectedStatus.value = 'all'
  sortBy.value = 'recent'
}

function emptyForm() {
  return {
    title: '',
    type: 'book',
    creator: '',
    year: '',
    status: 'wish',
    rating: 0,
    note: '',
<<<<<<< HEAD
    tagsText: '',
  }
}

// 标签输入框用逗号 / 顿号 / 分号分隔，提交前统一整理成数组
function parseFormTags(value) {
  return parseTags(value)
}

=======
  }
}

>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
const form = ref(emptyForm())

function openAdd() {
  form.value = emptyForm()
  formError.value = ''
  showAdd.value = true
}

async function submitAdd() {
  if (!form.value.title.trim()) {
    formError.value = '请先填写书名 / 片名 / 专辑名'
    return
  }

  submitting.value = true
  formError.value = ''
  try {
<<<<<<< HEAD
    const item = await store.addItem({ ...form.value, tags: parseFormTags(form.value.tagsText) })
=======
    const item = await store.addItem(form.value)
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    showAdd.value = false
    router.push({ name: 'detail', params: { id: item.id } })
  } catch (err) {
    formError.value = err.fields?.title || err.message || '保存失败，请稍后再试'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <div>
        <span class="eyebrow">My collection</span>
        <h1 class="page-title">收藏库</h1>
        <p class="muted small">
          共 {{ store.total }} 条收藏，当前筛选出 {{ store.pagination.total }} 条<template v-if="store.loading"> · 加载中…</template>。
        </p>
      </div>
<<<<<<< HEAD
      <button type="button" class="btn btn-primary" v-tip="'新建一条书、影、音收藏'" @click="openAdd">＋ 添加收藏</button>
=======
      <button type="button" class="btn btn-primary" @click="openAdd">＋ 添加收藏</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    </header>

    <section class="toolbar card">
      <label class="search">
        <span aria-hidden="true">🔍</span>
<<<<<<< HEAD
        <input
          v-model="keyword"
          class="input"
          type="search"
          placeholder="搜索标题、作者、标签或备注…"
          v-tip="'按标题、作者、标签或备注搜索，输入后自动筛选'"
        />
      </label>
      <ViewSwitch v-model="viewMode" />
      <select v-model="sortBy" class="select sort" aria-label="排序方式" v-tip="'选择列表的排序方式'">
=======
        <input v-model="keyword" class="input" type="search" placeholder="搜索标题、作者、标签或备注…" />
      </label>
      <select v-model="sortBy" class="select sort" aria-label="排序方式">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        <option v-for="sort in SORTS" :key="sort.key" :value="sort.key">{{ sort.label }}</option>
      </select>
    </section>

    <section class="filters">
      <div class="chip-group">
        <button
          v-for="type in typeOptions"
          :key="type.key"
          type="button"
          class="chip"
          :class="{ active: selectedType === type.key }"
<<<<<<< HEAD
          v-tip="type.key === 'all' ? '显示全部类型的收藏' : `只看${type.label}，共 ${type.count} 条`"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          @click="selectedType = type.key"
        >
          {{ type.emoji }} {{ type.label }} <span class="count">{{ type.count }}</span>
        </button>
      </div>

      <div class="tabs">
        <button
          v-for="status in statusOptions"
          :key="status.key"
          type="button"
          class="tab"
          :class="{ active: selectedStatus === status.key }"
<<<<<<< HEAD
          v-tip="status.key === 'all' ? '显示全部状态的收藏' : `只看「${status.label}」的收藏`"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          @click="selectedStatus = status.key"
        >
          {{ status.label }} {{ status.count }}
        </button>
      </div>
    </section>

    <p v-if="store.error" class="form-error">⚠️ {{ store.error }}</p>

<<<<<<< HEAD
    <section v-if="store.items.length" class="shelf-results" :class="{ 'is-loading': store.loading }">
      <div v-if="viewMode === 'card'" class="shelf-grid">
        <MediaCard v-for="item in store.items" :key="item.id" :item="item" />
      </div>
      <div v-else class="shelf-list">
        <MediaRow v-for="item in store.items" :key="item.id" :item="item" />
      </div>
    </section>

    <div v-if="store.hasMore" class="load-more">
      <button type="button" class="btn" :disabled="store.loadingMore" v-tip="'继续加载剩余的收藏'" @click="store.loadMore()">
=======
    <section v-if="store.items.length" class="shelf-grid" :class="{ 'is-loading': store.loading }">
      <MediaCard v-for="item in store.items" :key="item.id" :item="item" />
    </section>

    <div v-if="store.hasMore" class="load-more">
      <button type="button" class="btn" :disabled="store.loadingMore" @click="store.loadMore()">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        {{ store.loadingMore ? '加载中…' : `加载更多（还有 ${store.pagination.total - store.items.length} 条）` }}
      </button>
    </div>

    <section v-if="!store.items.length && !store.loading" class="card">
      <EmptyState
        :emoji="hasFilters ? '🔍' : '📭'"
        :title="hasFilters ? '没有找到匹配的收藏' : '收藏库还是空的'"
        :description="hasFilters ? '试试换个关键词，或者清空筛选条件。' : '添加第一条书影音，开始你的收藏之旅。'"
      >
        <div class="empty-actions">
<<<<<<< HEAD
          <button v-if="hasFilters" type="button" class="btn btn-sm" v-tip="'清除搜索和筛选条件'" @click="clearFilters">
            清空筛选
          </button>
          <button type="button" class="btn btn-primary btn-sm" v-tip="'添加一条新的收藏'" @click="openAdd">
            ＋ 添加收藏
          </button>
=======
          <button v-if="hasFilters" type="button" class="btn btn-sm" @click="clearFilters">清空筛选</button>
          <button type="button" class="btn btn-primary btn-sm" @click="openAdd">＋ 添加收藏</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        </div>
      </EmptyState>
    </section>

    <BaseModal v-model="showAdd" title="添加一条收藏" width="560px">
      <form class="add-form" @submit.prevent="submitAdd">
        <label class="field">
          <span>标题 *</span>
          <input v-model="form.title" class="input" type="text" placeholder="例如：三体 / 星际穿越" autofocus />
        </label>

        <div class="form-row">
          <label class="field">
            <span>类型</span>
            <select v-model="form.type" class="select">
              <option v-for="type in TYPES" :key="type.key" :value="type.key">
                {{ type.emoji }} {{ type.label }}
              </option>
            </select>
          </label>
          <label class="field">
            <span>状态</span>
            <select v-model="form.status" class="select">
              <option v-for="status in formStatusOptions" :key="status.key" :value="status.key">
                {{ status.emoji }} {{ status.label }}
              </option>
            </select>
          </label>
        </div>

        <div class="form-row">
          <label class="field">
            <span>作者 / 导演 / 歌手</span>
            <input v-model="form.creator" class="input" type="text" placeholder="选填" />
          </label>
          <label class="field">
            <span>年份</span>
            <input v-model="form.year" class="input" type="number" min="1800" max="2100" placeholder="选填" />
          </label>
        </div>

        <div class="field">
<<<<<<< HEAD
          <span>标签</span>
          <input
            v-model="form.tagsText"
            class="input"
            type="text"
            placeholder="用逗号分隔，例如：科幻、经典、通勤路上"
            v-tip="'多个标签用逗号、顿号或分号分隔，最多 20 个'"
          />
        </div>

        <div class="field">
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          <span>评分</span>
          <StarRating v-model="form.rating" size="1.3rem" show-value />
        </div>

        <label class="field">
          <span>备注</span>
          <textarea v-model="form.note" class="textarea" rows="3" placeholder="写点感想，之后在详情页也能继续编辑。"></textarea>
        </label>

        <p v-if="formError" class="form-error">⚠️ {{ formError }}</p>
        <p class="form-hint">没有封面也没关系，会自动生成一张专属配色的占位封面。</p>

        <!-- 让输入框里按 Enter 也能保存 -->
        <button type="submit" class="sr-only">保存收藏</button>
      </form>

      <template #footer>
<<<<<<< HEAD
        <button type="button" class="btn btn-ghost" v-tip="'关闭窗口，不保存'" @click="showAdd = false">取消</button>
        <button
          type="button"
          class="btn btn-primary"
          :disabled="submitting"
          v-tip="'保存后直接打开这条收藏的详情页'"
          @click="submitAdd"
        >
=======
        <button type="button" class="btn btn-ghost" @click="showAdd = false">取消</button>
        <button type="button" class="btn btn-primary" :disabled="submitting" @click="submitAdd">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          {{ submitting ? '保存中…' : '保存收藏' }}
        </button>
      </template>
    </BaseModal>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
}

.search {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
}

.search > span {
  position: absolute;
  left: 14px;
  font-size: 0.9rem;
  opacity: 0.7;
}

.search .input {
  padding-left: 40px;
}

.sort {
  width: 150px;
  flex: 0 0 auto;
}

.filters {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

<<<<<<< HEAD
.shelf-results {
  transition: opacity 0.18s ease;
}

.shelf-results.is-loading {
  opacity: 0.6;
  pointer-events: none;
}

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
.shelf-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
<<<<<<< HEAD
}

.shelf-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
=======
  transition: opacity 0.18s ease;
}

.shelf-grid.is-loading {
  opacity: 0.6;
  pointer-events: none;
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
}

.load-more {
  display: flex;
  justify-content: center;
  padding: 6px 0 4px;
}

.empty-actions {
  display: flex;
  gap: 10px;
  margin-top: 6px;
}

.add-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 6px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-error {
  padding: 8px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--danger) 10%, transparent);
  color: var(--danger);
  font-size: 0.82rem;
  font-weight: 600;
}

.form-hint {
  font-size: 0.78rem;
  color: var(--text-faint);
}

@media (max-width: 960px) {
  .shelf-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .shelf-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .sort {
    width: 100%;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 460px) {
  .shelf-grid {
    grid-template-columns: 1fr;
  }
}
</style>
