<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useShelfStore } from '@/stores/shelf'
import StatCard from '@/components/StatCard.vue'
import MediaCard from '@/components/MediaCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const store = useShelfStore()
const router = useRouter()

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了'
  if (hour < 12) return '早上好'
  if (hour < 18) return '下午好'
  return '晚上好'
})

const recentItems = computed(() => store.recent(4))
const heroCovers = computed(() =>
  store.recentItems
    .filter((item) => item.coverUrl)
    .slice(0, 3),
)

// 后端返回的近 6 个月数据里，最后一项就是当月
const monthlyCount = computed(() => store.monthlyStats.at(-1)?.count || 0)

const typeLinks = computed(() =>
  store.typeStats.map((type) => ({
    ...type,
    to: { name: 'shelf', query: { type: type.key } },
  })),
)

async function pickRandom() {
  try {
    const item = await store.randomItem()
    router.push({ name: 'detail', params: { id: item.id } })
  } catch {
    // 空收藏库时按钮本身是禁用的，这里只兜底网络错误
  }
}

onMounted(() => {
  store.loadSummary()
  store.loadRecent(6)
})
</script>

<template>
  <div class="page container">
    <section class="hero">
      <div class="hero-copy">
        <span class="hero-eyebrow">MY MINI SHELF</span>
        <h1>{{ greeting }}，<br />今天看点什么？</h1>
        <p class="hero-desc">
          把喜欢的书、电影和音乐收进同一个地方。已经收藏了
          <strong>{{ store.total }}</strong> 条，其中
          <strong>{{ store.doingCount }}</strong> 条进行中。
        </p>
        <div class="hero-actions">
          <RouterLink to="/shelf" class="btn btn-primary btn-lg" v-tip="'进入收藏库，浏览和筛选全部条目'">
            打开收藏库 →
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
        <RouterLink to="/shelf" class="btn btn-ghost btn-sm" v-tip="'查看收藏库的全部条目'">查看全部 →</RouterLink>
      </div>

      <div v-if="recentItems.length" class="media-grid">
        <MediaCard v-for="item in recentItems" :key="item.id" :item="item" />
      </div>
      <div v-else class="card">
        <EmptyState emoji="📭" title="还没有任何收藏" description="从添加第一条书影音开始吧。">
          <RouterLink to="/shelf" class="btn btn-primary btn-sm" v-tip="'去收藏库添加第一条收藏'">去添加</RouterLink>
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
        <RouterLink
          v-for="type in typeLinks"
          :key="type.key"
          :to="type.to"
          class="type-card card"
          v-tip="`只看${type.label}，共 ${type.count} 条`"
        >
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

.hero-stack {
  position: relative;
  width: 220px;
  height: 300px;
  flex: 0 0 auto;
  z-index: 1;
}

.stack-cover {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 168px;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 12px;
  border: 3px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 22px 46px rgba(14, 8, 45, 0.45);
  transition: transform 0.35s ease;
}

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
