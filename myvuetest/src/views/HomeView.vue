<script setup>
<<<<<<< HEAD
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShelfStore } from '@/stores/shelf'
import StatCard from '@/components/StatCard.vue'
import MediaCard from '@/components/MediaCard.vue'
import MediaRow from '@/components/MediaRow.vue'
import ViewSwitch from '@/components/ViewSwitch.vue'
import CoverArt from '@/components/CoverArt.vue'
import EmptyState from '@/components/EmptyState.vue'
import { normalizeView, withViewQuery } from '@/utils/view'

const store = useShelfStore()
const route = useRoute()
const router = useRouter()

const viewMode = ref(normalizeView(route.query.view))
const homeLoading = ref(true)

=======
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useShelfStore } from '@/stores/shelf'
import StatCard from '@/components/StatCard.vue'
import MediaCard from '@/components/MediaCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const store = useShelfStore()
const router = useRouter()

>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了'
  if (hour < 12) return '早上好'
  if (hour < 18) return '下午好'
  return '晚上好'
})

<<<<<<< HEAD
const isEmpty = computed(() => !homeLoading.value && store.total === 0)
const recentItems = computed(() => store.recent(4))
// 没有静态封面时也展示三条，交给 CoverArt 兜底，避免右侧整块空白
const heroCovers = ref([])
const heroPaused = ref(false)
const failedCovers = ref({})
const HERO_POOL_SIZE = 60
const HERO_ROTATE_MS = 5200

let heroTimer = null

function markCoverFailed(id) {
  failedCovers.value[id] = true
}

// Fisher-Yates：避免每次都是同一组封面
function shuffle(list) {
  const next = [...list]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

function startHeroRotation(pool) {
  clearInterval(heroTimer)
  heroTimer = null
  if (!pool.length) {
    heroCovers.value = []
    return
  }

  heroCovers.value = shuffle(pool).slice(0, 3)
  if (pool.length <= 3) return

  heroTimer = window.setInterval(() => {
    if (heroPaused.value || document.hidden) return
    const visible = new Set(heroCovers.value.map((item) => item.id))
    const candidates = pool.filter((item) => !visible.has(item.id))
    if (!candidates.length) return
    // 三张封面整体左移，新条目从右侧进入，形成持续轮换
    const next = candidates[Math.floor(Math.random() * candidates.length)]
    heroCovers.value = [...heroCovers.value.slice(1), next]
  }, HERO_ROTATE_MS)
}

watch(
  () => store.recentItems,
  (items) => startHeroRotation(items),
  { immediate: true },
=======
const recentItems = computed(() => store.recent(4))
const heroCovers = computed(() =>
  store.recentItems
    .filter((item) => item.coverUrl)
    .slice(0, 3),
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
)

// 后端返回的近 6 个月数据里，最后一项就是当月
const monthlyCount = computed(() => store.monthlyStats.at(-1)?.count || 0)

<<<<<<< HEAD
function shelfLink(query = {}) {
  return {
    name: 'shelf',
    query: {
      ...(viewMode.value === 'list' ? { view: 'list' } : {}),
      ...query,
    },
  }
}

const typeLinks = computed(() =>
  store.typeStats.map((type) => ({
    ...type,
    to: shelfLink({ type: type.key }),
  })),
)

// 从首页“查看全部”进入收藏库时沿用当前展示形态
const allLink = computed(() => shelfLink())

const quickChips = computed(() => [
  { key: 'doing', label: '进行中', count: store.doingCount, to: shelfLink({ status: 'doing' }) },
  { key: 'wish', label: '还没开始', count: store.wishCount, to: shelfLink({ status: 'wish' }) },
  { key: 'rating', label: '评分最高', count: null, to: shelfLink({ sort: 'rating' }) },
])

// 视图存在首页 URL 上，刷新和分享后保持，不写浏览器存储
watch(
  () => route.query.view,
  (value) => {
    viewMode.value = normalizeView(value)
  },
)

watch(viewMode, (value) => {
  if (normalizeView(route.query.view) === value) return
  router.replace({ name: 'home', query: withViewQuery(route.query, value) })
})

=======
const typeLinks = computed(() =>
  store.typeStats.map((type) => ({
    ...type,
    to: { name: 'shelf', query: { type: type.key } },
  })),
)

>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
async function pickRandom() {
  try {
    const item = await store.randomItem()
    router.push({ name: 'detail', params: { id: item.id } })
  } catch {
    // 空收藏库时按钮本身是禁用的，这里只兜底网络错误
  }
}

<<<<<<< HEAD
onMounted(async () => {
  homeLoading.value = true
  await Promise.all([store.loadSummary(), store.loadRecent(HERO_POOL_SIZE)])
  homeLoading.value = false
})

onBeforeUnmount(() => {
  clearInterval(heroTimer)
=======
onMounted(() => {
  store.loadSummary()
  store.loadRecent(6)
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
})
</script>

<template>
  <div class="page container">
    <section class="hero">
      <div class="hero-copy">
        <span class="hero-eyebrow">MY MINI SHELF</span>
<<<<<<< HEAD
        <h1 v-if="isEmpty">先收进第一条吧</h1>
        <h1 v-else>{{ greeting }}，<br />今天看点什么？</h1>
        <p v-if="homeLoading" class="hero-desc">正在整理你的收藏…</p>
        <p v-else-if="isEmpty" class="hero-desc">
          收藏库还是空的。先把一本想读的书、一部想看的电影或一首想听的歌收进来吧。
        </p>
        <p v-else class="hero-desc">
=======
        <h1>{{ greeting }}，<br />今天看点什么？</h1>
        <p class="hero-desc">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          把喜欢的书、电影和音乐收进同一个地方。已经收藏了
          <strong>{{ store.total }}</strong> 条，其中
          <strong>{{ store.doingCount }}</strong> 条进行中。
        </p>
        <div class="hero-actions">
<<<<<<< HEAD
          <RouterLink
            to="/shelf"
            class="btn btn-primary btn-lg"
            v-tip="isEmpty ? '去收藏库添加第一条收藏' : '进入收藏库，浏览和筛选全部条目'"
          >
            {{ isEmpty ? '去添加第一条 →' : '打开收藏库 →' }}
          </RouterLink>
          <button
            type="button"
            class="btn btn-lg hero-random"
            :disabled="!store.total"
            v-tip="store.total ? '从收藏中随机挑一条打开' : '收藏库为空时不可用'"
            @click="pickRandom"
          >
            🎲 随便看看
          </button>
        </div>

        <div v-if="!homeLoading && !isEmpty" class="hero-chips">
          <RouterLink
            v-for="chip in quickChips"
            :key="chip.key"
            :to="chip.to"
            class="hero-chip"
            v-tip="`查看「${chip.label}」的收藏`"
          >
            {{ chip.label }}
            <strong v-if="chip.count !== null">{{ chip.count }}</strong>
          </RouterLink>
        </div>
      </div>

      <div
        v-if="heroCovers.length"
        class="hero-stack"
        @mouseenter="heroPaused = true"
        @mouseleave="heroPaused = false"
        @focusin="heroPaused = true"
        @focusout="heroPaused = false"
      >
        <RouterLink
          v-for="(item, index) in heroCovers"
          :key="item.id"
          :to="{ name: 'detail', params: { id: item.id } }"
          class="stack-cover"
          :class="`stack-${index}`"
          v-tip="`查看《${item.title}》的详情`"
        >
          <img
            v-if="item.coverUrl && !failedCovers[item.id]"
            :src="item.coverUrl"
            :alt="item.title"
            @error="markCoverFailed(item.id)"
          />
          <CoverArt v-else :item="item" />
        </RouterLink>
      </div>
    </section>

    <section v-if="homeLoading" class="stat-grid" aria-hidden="true">
      <div v-for="n in 4" :key="n" class="card stat-skeleton">
        <span class="sk sk-icon"></span>
        <span class="sk sk-line sk-w60"></span>
        <span class="sk sk-line sk-w40"></span>
      </div>
    </section>
    <section v-else class="stat-grid">
=======
          <RouterLink to="/shelf" class="btn btn-primary btn-lg">打开收藏库 →</RouterLink>
          <button type="button" class="btn btn-lg hero-random" :disabled="!store.total" @click="pickRandom">
            🎲 随便看看
          </button>
        </div>
      </div>

      <div v-if="heroCovers.length" class="hero-stack" aria-hidden="true">
        <img
          v-for="(item, index) in heroCovers"
          :key="item.id"
          :src="item.coverUrl"
          :alt="item.title"
          class="stack-cover"
          :class="`stack-${index}`"
        />
      </div>
    </section>

    <section class="stat-grid">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      <StatCard label="收藏总数" :value="store.total" hint="书 · 影 · 音" icon="📚" />
      <StatCard label="已完成" :value="store.doneCount" hint="完成率持续上升" icon="✅" tone="success" />
      <StatCard label="平均评分" :value="store.avgRating" hint="只统计已评分条目" icon="⭐" tone="warning" />
      <StatCard label="本月新增" :value="monthlyCount" hint="保持记录的习惯" icon="🌱" tone="danger" />
    </section>

    <section class="recent-section">
      <div class="section-head">
        <div>
          <span class="eyebrow">Recently added</span>
          <h2 class="section-title">最近添加</h2>
        </div>
<<<<<<< HEAD
        <div class="recent-actions">
          <ViewSwitch v-model="viewMode" />
          <RouterLink :to="allLink" class="btn btn-ghost btn-sm" v-tip="'查看收藏库的全部条目'">查看全部 →</RouterLink>
        </div>
      </div>

      <div v-if="homeLoading">
        <div v-if="viewMode === 'card'" class="media-grid" aria-hidden="true">
          <div v-for="n in 4" :key="n" class="card recent-skeleton">
            <div class="sk sk-cover"></div>
            <div class="sk-body">
              <span class="sk sk-line sk-w40"></span>
              <span class="sk sk-line sk-w70"></span>
              <span class="sk sk-line sk-w60"></span>
            </div>
          </div>
        </div>
        <div v-else class="recent-list" aria-hidden="true">
          <div v-for="n in 4" :key="n" class="card row-skeleton">
            <span class="sk sk-thumb"></span>
            <span class="sk-lines">
              <span class="sk sk-line sk-w60"></span>
              <span class="sk sk-line sk-w40"></span>
            </span>
          </div>
        </div>
      </div>
      <div v-else-if="recentItems.length">
        <div v-if="viewMode === 'card'" class="media-grid">
          <MediaCard v-for="item in recentItems" :key="item.id" :item="item" />
        </div>
        <div v-else class="recent-list">
          <MediaRow v-for="item in recentItems" :key="item.id" :item="item" />
        </div>
      </div>
      <div v-else class="card">
        <EmptyState emoji="📭" title="还没有任何收藏" description="从添加第一条书影音开始吧。">
          <RouterLink to="/shelf" class="btn btn-primary btn-sm" v-tip="'去收藏库添加第一条收藏'">去添加</RouterLink>
=======
        <RouterLink to="/shelf" class="btn btn-ghost btn-sm">查看全部 →</RouterLink>
      </div>

      <div v-if="recentItems.length" class="media-grid">
        <MediaCard v-for="item in recentItems" :key="item.id" :item="item" />
      </div>
      <div v-else class="card">
        <EmptyState emoji="📭" title="还没有任何收藏" description="从添加第一条书影音开始吧。">
          <RouterLink to="/shelf" class="btn btn-primary btn-sm">去添加</RouterLink>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        </EmptyState>
      </div>
    </section>

    <section class="type-section">
      <div class="section-head">
        <div>
          <span class="eyebrow">Browse by type</span>
          <h2 class="section-title">按类型逛逛</h2>
        </div>
      </div>
      <div class="type-grid">
<<<<<<< HEAD
        <RouterLink
          v-for="type in typeLinks"
          :key="type.key"
          :to="type.to"
          class="type-card card"
          v-tip="`只看${type.label}，共 ${type.count} 条`"
        >
=======
        <RouterLink v-for="type in typeLinks" :key="type.key" :to="type.to" class="type-card card">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          <span class="type-emoji">{{ type.emoji }}</span>
          <span class="type-body">
            <strong>{{ type.label }}</strong>
            <small>{{ type.count }} 条收藏</small>
          </span>
          <span class="type-arrow">→</span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 48px 52px;
  border-radius: 30px;
  overflow: hidden;
  background:
    radial-gradient(600px 320px at 85% 10%, rgba(255, 255, 255, 0.18), transparent 65%),
    linear-gradient(135deg, #6d5ae0 0%, #4c37b8 55%, #2c1f74 100%);
  color: #fff;
  box-shadow: 0 24px 60px rgba(72, 52, 173, 0.32);
}

.hero::after {
  content: '';
  position: absolute;
  width: 420px;
  height: 420px;
  right: -120px;
  bottom: -220px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow:
    0 0 0 60px rgba(255, 255, 255, 0.04),
    0 0 0 120px rgba(255, 255, 255, 0.03);
  pointer-events: none;
}

.hero-copy {
  position: relative;
  z-index: 1;
  max-width: 560px;
}

.hero-eyebrow {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.12);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.2em;
}

.hero h1 {
  margin-top: 16px;
  font-size: clamp(1.9rem, 4vw, 2.9rem);
  line-height: 1.22;
  letter-spacing: -0.02em;
}

.hero-desc {
  margin-top: 14px;
  max-width: 44ch;
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.95rem;
}

.hero-desc strong {
  color: #fff;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 26px;
}

.hero .btn-primary {
  background: #fff;
  color: #3b2a94;
  box-shadow: 0 12px 30px rgba(15, 8, 50, 0.3);
}

.hero-random {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}

.hero-random:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.6);
}

.hero-random:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

<<<<<<< HEAD
.hero-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 600;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;
}

.hero-chip:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.55);
  transform: translateY(-1px);
}

.hero-chip:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.hero-chip strong {
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  font-size: 0.72rem;
  font-weight: 700;
}

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
.hero-stack {
  position: relative;
  width: 220px;
  height: 300px;
  flex: 0 0 auto;
<<<<<<< HEAD
  margin-right: 26px;
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  z-index: 1;
}

.stack-cover {
  position: absolute;
  top: 50%;
  left: 50%;
<<<<<<< HEAD
  display: block;
  width: 168px;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border-radius: 12px;
  border: 3px solid rgba(255, 255, 255, 0.85);
  background: var(--surface-2);
=======
  width: 168px;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 12px;
  border: 3px solid rgba(255, 255, 255, 0.85);
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  box-shadow: 0 22px 46px rgba(14, 8, 45, 0.45);
  transition: transform 0.35s ease;
}

<<<<<<< HEAD
.stack-cover:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 4px;
}

.stack-cover img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
.stack-0 {
  transform: translate(-78%, -54%) rotate(-10deg);
}

.stack-1 {
  transform: translate(-50%, -50%) rotate(0deg);
  z-index: 2;
}

.stack-2 {
  transform: translate(-18%, -46%) rotate(10deg);
}

.hero-stack:hover .stack-0 {
  transform: translate(-86%, -56%) rotate(-14deg);
}

.hero-stack:hover .stack-2 {
  transform: translate(-12%, -44%) rotate(14deg);
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.recent-section,
.type-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.media-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

<<<<<<< HEAD
.recent-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sk {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: 8px;
  background: var(--surface-2);
}

.sk::after {
  content: '';
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--surface) 70%, transparent),
    transparent
  );
  animation: shimmer 1.4s ease-in-out infinite;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}

.stat-skeleton {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
}

.sk-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
}

.sk-line {
  height: 12px;
  border-radius: 6px;
}

.sk-w40 {
  width: 40%;
}

.sk-w60 {
  width: 60%;
}

.sk-w70 {
  width: 70%;
}

.recent-skeleton {
  overflow: hidden;
}

.sk-cover {
  width: 100%;
  aspect-ratio: 2 / 3;
  border-radius: 0;
}

.sk-body {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 14px 16px 16px;
}

.row-skeleton {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
}

.sk-thumb {
  flex: 0 0 auto;
  width: 52px;
  height: 78px;
}

.sk-lines {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .sk::after {
    display: none;
  }
}

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
.type-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.type-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.type-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--primary) 40%, var(--border));
  box-shadow: var(--shadow);
}

.type-emoji {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--primary-soft);
  font-size: 1.3rem;
}

.type-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  line-height: 1.35;
}

.type-body strong {
  font-size: 0.98rem;
}

.type-body small {
  font-size: 0.78rem;
  color: var(--text-soft);
}

.type-arrow {
  color: var(--text-faint);
  transition: transform 0.2s ease;
}

.type-card:hover .type-arrow {
  transform: translateX(3px);
  color: var(--primary);
}

<<<<<<< HEAD
@media (max-width: 1100px) {
  .hero-stack {
    margin-right: 0;
  }
}

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
@media (max-width: 960px) {
  .stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .media-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .hero {
    padding: 36px 28px;
  }

  .hero-stack {
    display: none;
  }

  .type-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .hero {
    padding: 30px 22px;
    border-radius: 24px;
  }

  .hero-actions .btn {
    flex: 1;
  }

  .stat-grid,
  .media-grid {
    grid-template-columns: 1fr;
  }
}
</style>
