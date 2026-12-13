<script setup>
import { computed, onMounted } from 'vue'
import { useShelfStore } from '@/stores/shelf'
import StatCard from '@/components/StatCard.vue'

const store = useShelfStore()

onMounted(() => store.loadSummary())

const TYPE_COLORS = {
  book: '#6d5ae0',
  movie: '#4f8cff',
  music: '#f5a524',
}

const completionRate = computed(() =>
  store.total ? Math.round((store.doneCount / store.total) * 100) : 0,
)

const typeRows = computed(() =>
  store.typeStats.map((row) => ({
    ...row,
    color: TYPE_COLORS[row.key] || '#6d5ae0',
    percent: store.total ? Math.round((row.count / store.total) * 100) : 0,
  })),
)

const topType = computed(() => {
  const sorted = [...store.typeStats].sort((a, b) => b.count - a.count)
  return sorted[0]?.count ? sorted[0] : null
})

const donutStyle = computed(() => {
  if (!store.total) return { background: 'var(--surface-2)' }
  let acc = 0
  const segments = store.statusStats.map((row) => {
    const start = acc
    acc += (row.count / store.total) * 100
    return `${row.color} ${start}% ${acc}%`
  })
  return { background: `conic-gradient(${segments.join(', ')})` }
})

const monthlyMax = computed(() => Math.max(1, ...store.monthlyStats.map((month) => month.count)))

function monthHeight(count) {
  if (!count) return '0%'
  return `${Math.max(8, Math.round((count / monthlyMax.value) * 100))}%`
}

const ratedCount = computed(() => store.ratedCount)
const ratingMax = computed(() => Math.max(1, ...store.ratingStats.map((row) => row.count)))

function ratingWidth(count) {
  return `${Math.round((count / ratingMax.value) * 100)}%`
}
</script>

<template>
  <div class="page container">
    <header class="page-head">
      <div>
        <span class="eyebrow">Insights</span>
        <h1 class="page-title">收藏统计</h1>
        <p class="muted small">数据实时来自 MySQL，登录同一账号即可跨设备同步。</p>
      </div>
<<<<<<< HEAD
      <RouterLink to="/shelf" class="btn" v-tip="'去收藏库查看和筛选条目'">去收藏库 →</RouterLink>
=======
      <RouterLink to="/shelf" class="btn">去收藏库 →</RouterLink>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    </header>

    <p v-if="store.error" class="form-error">⚠️ {{ store.error }}</p>

    <section class="stat-grid">
      <StatCard label="收藏总数" :value="store.total" hint="书 · 影 · 音" icon="📚" />
      <StatCard label="完成率" :value="`${completionRate}%`" :hint="`${store.doneCount} 条已完成`" icon="🎯" tone="success" />
      <StatCard label="平均评分" :value="store.avgRating" :hint="`${ratedCount} 条已评分`" icon="⭐" tone="warning" />
      <StatCard label="未开始清单" :value="store.wishCount" hint="待解锁的内容" icon="🌱" tone="danger" />
    </section>

    <section class="chart-grid">
      <div class="card chart-card">
        <div class="section-head">
          <h2 class="chart-title">类型分布</h2>
          <span class="muted small">共 {{ store.total }} 条</span>
        </div>
        <div class="bar-list">
          <div v-for="row in typeRows" :key="row.key" class="bar-row">
            <div class="bar-label">
              <span>{{ row.emoji }} {{ row.label }}</span>
              <strong>{{ row.count }} 条 · {{ row.percent }}%</strong>
            </div>
            <div class="bar-track">
              <div class="bar-fill" :style="{ width: `${row.percent}%`, background: row.color }"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="card chart-card">
        <h2 class="chart-title">状态概览</h2>
        <div class="donut-wrap">
          <div class="donut" :style="donutStyle">
            <div class="donut-hole">
              <strong>{{ store.total }}</strong>
              <span>总收藏</span>
            </div>
          </div>
          <ul class="legend">
            <li v-for="row in store.statusStats" :key="row.key">
              <span class="legend-dot" :style="{ background: row.color }"></span>
              <span class="legend-label">{{ row.label }}</span>
              <strong>{{ row.count }}</strong>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="card chart-card">
      <div class="section-head">
        <h2 class="chart-title">近 6 个月新增</h2>
        <span class="muted small">按添加时间统计</span>
      </div>
      <div class="month-chart">
        <div v-for="month in store.monthlyStats" :key="month.key" class="month-col">
          <span class="month-value">{{ month.count }}</span>
          <div class="month-track">
            <div class="month-bar" :style="{ height: monthHeight(month.count) }"></div>
          </div>
          <span class="month-label">{{ month.label }}</span>
        </div>
      </div>
    </section>

    <section class="chart-grid">
      <div class="card chart-card">
        <div class="section-head">
          <h2 class="chart-title">评分分布</h2>
          <span class="muted small">{{ ratedCount }} 条已评分</span>
        </div>
        <div v-if="ratedCount" class="rating-list">
          <div v-for="row in store.ratingStats" :key="row.score" class="rating-row">
            <span class="rating-label">{{ row.score }} 星</span>
            <div class="bar-track">
              <div class="bar-fill rating-fill" :style="{ width: ratingWidth(row.count) }"></div>
            </div>
            <span class="rating-count">{{ row.count }}</span>
          </div>
        </div>
        <p v-else class="muted small rating-empty">还没有评分，去详情页点亮星星吧。</p>
      </div>

      <div class="card chart-card insight-card">
        <h2 class="chart-title">收藏小结</h2>
        <ul class="insights">
          <li>
            <span>完成度</span>
            <strong>{{ completionRate }}%</strong>
          </li>
          <li>
            <span>最常收藏</span>
            <strong v-if="topType">{{ topType.emoji }} {{ topType.label }}</strong>
            <strong v-else>暂无</strong>
          </li>
          <li>
            <span>进行中</span>
            <strong>{{ store.doingCount }} 条</strong>
          </li>
          <li>
            <span>平均每类</span>
            <strong>{{ store.total ? (store.total / 3).toFixed(1) : '0.0' }} 条</strong>
          </li>
        </ul>
        <p class="insight-note">
          {{ store.total ? `已经记录了 ${store.total} 条内容，继续保持这个习惯吧。` : '收藏库还是空的，先去添加第一条吧。' }}
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.chart-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.chart-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 22px 24px;
}

.chart-title {
  font-size: 1.02rem;
  font-weight: 700;
}

.bar-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bar-row {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.bar-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.85rem;
  color: var(--text-soft);
}

.bar-label strong {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text);
}

.bar-track {
  height: 10px;
  border-radius: 999px;
  background: var(--surface-2);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.5s ease;
}

.rating-fill {
  background: linear-gradient(90deg, #f5a524, #ffcf6b);
}

.donut-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  flex: 1;
}

.donut {
  width: 172px;
  height: 172px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  box-shadow: inset 0 0 0 1px var(--border);
}

.donut-hole {
  width: 108px;
  height: 108px;
  border-radius: 50%;
  background: var(--surface);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  border: 1px solid var(--border);
}

.donut-hole strong {
  font-size: 1.65rem;
  line-height: 1.1;
}

.donut-hole span {
  font-size: 0.72rem;
  color: var(--text-faint);
}

.legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 130px;
}

.legend li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-soft);
}

.legend li strong {
  margin-left: auto;
  color: var(--text);
  font-size: 0.86rem;
}

.legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.legend-label {
  flex: 1;
}

.month-chart {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  height: 190px;
  padding-top: 8px;
}

.month-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  height: 100%;
}

.month-value {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-soft);
}

.month-track {
  flex: 1;
  width: 100%;
  max-width: 54px;
  display: flex;
  align-items: flex-end;
  border-radius: 8px;
  background: var(--surface-2);
  overflow: hidden;
}

.month-bar {
  width: 100%;
  border-radius: 8px;
  background: linear-gradient(180deg, var(--primary), color-mix(in srgb, var(--primary) 45%, transparent));
  transition: height 0.5s ease;
}

.month-label {
  font-size: 0.74rem;
  color: var(--text-faint);
}

.rating-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rating-row {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 30px;
  align-items: center;
  gap: 10px;
}

.rating-label,
.rating-count {
  font-size: 0.8rem;
  color: var(--text-soft);
}

.rating-count {
  text-align: right;
  font-weight: 600;
  color: var(--text);
}

.rating-empty {
  padding: 20px 0;
}

.insight-card {
  justify-content: flex-start;
}

.insights {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.insights li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px dashed var(--border);
  font-size: 0.86rem;
  color: var(--text-soft);
}

.insights li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.insights strong {
  color: var(--text);
  font-size: 0.9rem;
}

.insight-note {
  margin-top: auto;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.82rem;
  font-weight: 600;
}

@media (max-width: 960px) {
  .stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .chart-grid {
    grid-template-columns: 1fr;
  }

  .month-chart {
    gap: 8px;
    height: 160px;
  }
}

@media (max-width: 480px) {
  .stat-grid {
    grid-template-columns: 1fr;
  }

  .donut-wrap {
    gap: 20px;
  }
}
</style>
