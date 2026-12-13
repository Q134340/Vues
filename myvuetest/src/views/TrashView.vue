<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useShelfStore } from '@/stores/shelf'
import CoverArt from '@/components/CoverArt.vue'
import BaseModal from '@/components/BaseModal.vue'
import EmptyState from '@/components/EmptyState.vue'
import { statusMeta, typeMeta } from '@/utils/constants'

const store = useShelfStore()

const message = ref('')
let flashTimer

function flash(text) {
  message.value = text
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => {
    message.value = ''
  }, 1800)
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const pad = (number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

const confirmTarget = ref(null)
const confirmEmpty = ref(false)
const busy = ref(false)

const showConfirm = computed({
  get: () => confirmTarget.value !== null || confirmEmpty.value,
  set: (value) => {
    if (!value) {
      confirmTarget.value = null
      confirmEmpty.value = false
    }
  },
})

function askPermanent(item) {
  confirmEmpty.value = false
  confirmTarget.value = item
}

function askEmpty() {
  confirmTarget.value = null
  confirmEmpty.value = true
}

async function runConfirm() {
  busy.value = true
  try {
    if (confirmEmpty.value) {
      const count = await store.emptyTrash()
      flash(`已永久删除 ${count} 条收藏`)
    } else {
      await store.deletePermanently(confirmTarget.value.id)
      flash('已永久删除')
    }
    confirmTarget.value = null
    confirmEmpty.value = false
  } catch (error) {
    flash(error.message || '操作失败，请稍后再试')
  } finally {
    busy.value = false
  }
}

async function restore(item) {
  try {
    await store.restoreItem(item.id)
    flash(`《${item.title}》已恢复`)
  } catch (error) {
    flash(error.message || '恢复失败，请稍后再试')
  }
}

onMounted(() => {
  store.loadSummary()
  store.loadTrash()
})

onBeforeUnmount(() => clearTimeout(flashTimer))
</script>

<template>
  <div class="page container trash-page">
    <RouterLink to="/settings" class="back-link" v-tip="'返回设置页'">← 返回设置</RouterLink>

    <header class="page-head">
      <div>
        <span class="eyebrow">Recycle bin</span>
        <h1 class="page-title">回收站</h1>
        <p class="muted small">
          删除的收藏会先放在这里，共 {{ store.trashItems.length }} 条。恢复后会回到收藏库，永久删除则无法找回。
        </p>
      </div>
      <button
        v-if="store.trashItems.length"
        type="button"
        class="btn btn-danger"
        v-tip="'永久删除回收站中的全部条目'"
        @click="askEmpty"
      >
        清空回收站
      </button>
    </header>

    <div v-if="store.trashLoading" class="card loading-card">
      <p class="muted">正在加载回收站…</p>
    </div>

    <section v-else-if="store.trashItems.length" class="trash-grid">
      <article v-for="item in store.trashItems" :key="item.id" class="trash-card card">
        <div class="trash-cover">
          <CoverArt :item="item" />
        </div>
        <div class="trash-body">
          <div class="trash-meta">
            <span>{{ typeMeta(item.type).emoji }} {{ typeMeta(item.type).label }}</span>
            <span>{{ statusMeta(item.status, item.type).label }}</span>
          </div>
          <h2 class="trash-title">{{ item.title }}</h2>
          <p class="muted small">{{ item.creator || '未知作者' }}</p>
          <p class="trash-date">删除于 {{ formatDate(item.deletedAt) }}</p>
          <div class="trash-actions">
            <button type="button" class="btn btn-sm" v-tip="'恢复到收藏库'" @click="restore(item)">
              恢复
            </button>
            <button
              type="button"
              class="btn btn-sm btn-danger"
              v-tip="'永久删除，无法恢复'"
              @click="askPermanent(item)"
            >
              永久删除
            </button>
          </div>
        </div>
      </article>
    </section>

    <div v-else class="card">
      <EmptyState emoji="🗑️" title="回收站是空的" description="在详情页删除的收藏会暂时出现在这里。">
        <RouterLink to="/shelf" class="btn btn-primary btn-sm">回到收藏库</RouterLink>
      </EmptyState>
    </div>

    <Transition name="toast">
      <span v-if="message" class="toast" role="status">{{ message }}</span>
    </Transition>

    <BaseModal v-model="showConfirm" :title="confirmEmpty ? '清空回收站' : '永久删除'" width="430px">
      <p v-if="confirmEmpty">
        将永久删除回收站中的 {{ store.trashItems.length }} 条收藏，此操作无法恢复。
      </p>
      <p v-else>
        确定要永久删除《{{ confirmTarget?.title }}》吗？此操作无法恢复。
      </p>
      <template #footer>
        <button type="button" class="btn btn-ghost" :disabled="busy" @click="showConfirm = false">
          取消
        </button>
        <button type="button" class="btn btn-danger" :disabled="busy" @click="runConfirm">
          {{ busy ? '处理中…' : '确认永久删除' }}
        </button>
      </template>
    </BaseModal>
  </div>
</template>

<style scoped>
.trash-page {
  max-width: 980px;
}

.back-link {
  align-self: flex-start;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text-soft);
  padding: 6px 12px;
  border-radius: 999px;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.back-link:hover {
  background: var(--surface-2);
  color: var(--primary);
}

.loading-card {
  padding: 40px;
  text-align: center;
}

.trash-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.trash-card {
  display: flex;
  gap: 16px;
  padding: 14px;
}

.trash-cover {
  width: 92px;
  flex: 0 0 auto;
  aspect-ratio: 2 / 3;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.trash-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.trash-meta {
  display: flex;
  gap: 8px;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-faint);
  flex-wrap: wrap;
}

.trash-title {
  font-size: 1rem;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trash-date {
  margin-top: 2px;
  font-size: 0.72rem;
  color: var(--text-faint);
}

.trash-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
  padding-top: 8px;
  flex-wrap: wrap;
}

@media (max-width: 720px) {
  .trash-grid {
    grid-template-columns: 1fr;
  }
}
</style>
