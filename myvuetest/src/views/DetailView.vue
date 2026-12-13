<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useShelfStore } from '@/stores/shelf'
import CoverArt from '@/components/CoverArt.vue'
import StarRating from '@/components/StarRating.vue'
import BaseModal from '@/components/BaseModal.vue'
import EmptyState from '@/components/EmptyState.vue'
import { STATUSES, TYPES, statusMeta, typeMeta } from '@/utils/constants'
<<<<<<< HEAD
import { parseTags, formatTags } from '@/utils/tags'
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

const props = defineProps({
  id: { type: String, required: true },
})

const store = useShelfStore()
const router = useRouter()

const item = ref(null)
const loading = ref(true)
const notFound = ref(false)
const loadError = ref('')
const coverError = ref(false)

const type = computed(() => typeMeta(item.value?.type))
const status = computed(() => statusMeta(item.value?.status, item.value?.type))

let flashTimer
let noteTimer

const message = ref('')
function flash(text) {
  message.value = text
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => {
    message.value = ''
  }, 1600)
}

const noteDraft = ref('')
<<<<<<< HEAD

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
watch(
  () => item.value?.id,
  () => {
    noteDraft.value = item.value?.note || ''
  },
  { immediate: true },
)

async function load() {
  loading.value = true
  notFound.value = false
  loadError.value = ''
  coverError.value = false
  clearTimeout(noteTimer)

  try {
    item.value = await store.fetchItem(props.id)
  } catch (err) {
    item.value = null
    if (err.status === 404) notFound.value = true
    else loadError.value = err.message || '加载失败，请稍后再试'
  } finally {
    loading.value = false
  }
}

watch(() => props.id, load, { immediate: true })

// 当前条目有明确类型，状态文案按对应载体显示（书/影视/音乐）
const statusLabel = (key) => statusMeta(key, item.value?.type).label

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const pad = (number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function onNoteInput(event) {
  noteDraft.value = event.target.value
  clearTimeout(noteTimer)
  noteTimer = setTimeout(saveNote, 600)
}

async function saveNote() {
  if (!item.value) return
  const note = noteDraft.value.trim()
  if (note === item.value.note) return
  try {
    item.value = await store.updateItem(item.value.id, { note })
    flash('备注已保存')
  } catch (err) {
    flash(err.message || '备注保存失败')
  }
}

async function setStatus(next) {
  if (!item.value || item.value.status === next) return
  try {
    item.value = await store.updateItem(item.value.id, { status: next })
    flash(`状态已更新为「${statusMeta(next, item.value?.type).label}」`)
  } catch (err) {
    flash(err.message || '状态更新失败')
  }
}

async function setRating(rating) {
  if (!item.value) return
  try {
    item.value = await store.updateItem(item.value.id, { rating })
    flash(rating > 0 ? `已评 ${rating} 星` : '已清除评分')
  } catch (err) {
    flash(err.message || '评分更新失败')
  }
}

const showDelete = ref(false)

async function confirmDelete() {
  if (!item.value) return
  const id = item.value.id
  showDelete.value = false
  try {
    await store.removeItem(id)
    router.push({ name: 'shelf' })
  } catch (err) {
    flash(err.message || '删除失败，请稍后再试')
  }
}

const showEdit = ref(false)
const savingEdit = ref(false)
const editError = ref('')
<<<<<<< HEAD
const editForm = ref({ title: '', type: 'book', creator: '', year: '', tagsText: '' })
=======
const editForm = ref({ title: '', type: 'book', creator: '', year: '' })
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

function openEdit() {
  if (!item.value) return
  editForm.value = {
    title: item.value.title,
    type: item.value.type,
    creator: item.value.creator,
    year: item.value.year ?? '',
<<<<<<< HEAD
    tagsText: formatTags(item.value.tags),
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
  }
  editError.value = ''
  showEdit.value = true
}

async function saveEdit() {
  if (!editForm.value.title.trim()) {
    editError.value = '标题不能为空'
    return
  }

  savingEdit.value = true
  editError.value = ''
  try {
    item.value = await store.updateItem(item.value.id, {
      title: editForm.value.title.trim(),
      type: editForm.value.type,
      creator: editForm.value.creator.trim(),
      year: editForm.value.year === '' ? null : Number(editForm.value.year),
<<<<<<< HEAD
      tags: parseTags(editForm.value.tagsText),
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    })
    showEdit.value = false
    flash('信息已更新')
  } catch (err) {
    editError.value = err.fields?.title || err.message || '保存失败，请稍后再试'
  } finally {
    savingEdit.value = false
  }
}

onBeforeUnmount(() => {
  clearTimeout(noteTimer)
  clearTimeout(flashTimer)
})
</script>

<template>
  <div class="page container">
    <div v-if="loading" class="card loading-card">
      <p class="muted">正在加载收藏…</p>
    </div>

    <template v-else-if="item">
<<<<<<< HEAD
      <RouterLink to="/shelf" class="back-link" v-tip="'返回收藏库列表'">← 返回收藏库</RouterLink>
=======
      <RouterLink to="/shelf" class="back-link">← 返回收藏库</RouterLink>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

      <div class="detail-grid">
        <aside class="cover-panel">
          <div class="cover-frame">
            <img
              v-if="item.coverUrl && !coverError"
              :src="item.coverUrl"
              :alt="`${item.title} 封面`"
              @error="coverError = true"
            />
            <CoverArt v-else :item="item" />
          </div>
          <div class="cover-meta card">
            <div>
              <span>添加于</span>
              <strong>{{ formatDate(item.createdAt) }}</strong>
            </div>
            <div>
              <span>最近更新</span>
              <strong>{{ formatDate(item.updatedAt) }}</strong>
            </div>
          </div>
        </aside>

        <section class="info">
          <div class="badges">
            <span class="type-badge">{{ type.emoji }} {{ type.label }}</span>
            <span
              class="status-badge"
              :style="{
                color: status.color,
                backgroundColor: `color-mix(in srgb, ${status.color} 16%, transparent)`,
              }"
            >
              {{ status.emoji }} {{ status.label }}
            </span>
          </div>

          <h1 class="title">{{ item.title }}</h1>
          <p class="byline">
            {{ item.creator || '未知作者' }}
            <span v-if="item.year">· {{ item.year }}</span>
          </p>

          <div v-if="item.tags?.length" class="tags">
<<<<<<< HEAD
            <RouterLink
              v-for="tag in item.tags"
              :key="tag"
              :to="{ name: 'shelf', query: { keyword: tag } }"
              class="tag"
              v-tip="`按标签「${tag}」筛选收藏库`"
            >
              # {{ tag }}
            </RouterLink>
=======
            <span v-for="tag in item.tags" :key="tag" class="tag"># {{ tag }}</span>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          </div>

          <div class="panel card">
            <div class="panel-split">
              <div>
<<<<<<< HEAD
                <h2 class="panel-title">收藏状态</h2>
                <p class="muted small">切换状态后，开始与完成时间会自动记录，统计页同步更新。</p>
=======
                <h2 class="panel-title">进度状态</h2>
                <p class="muted small">切换状态后，统计页会同步更新。</p>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
              </div>
              <div class="status-switch">
                <button
                  v-for="option in STATUSES"
                  :key="option.key"
                  type="button"
                  class="status-btn"
                  :class="{ active: item.status === option.key }"
<<<<<<< HEAD
                  v-tip="`把状态改为「${statusLabel(option.key)}」`"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
                  @click="setStatus(option.key)"
                >
                  {{ option.emoji }} {{ statusLabel(option.key) }}
                </button>
              </div>
            </div>
<<<<<<< HEAD
            <p class="date-meta muted small">
              开始于 {{ formatDate(item.startedAt) }}
              <template v-if="item.finishedAt"> · 完成于 {{ formatDate(item.finishedAt) }}</template>
            </p>
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          </div>

          <div class="panel card">
            <div class="panel-split">
              <div>
                <h2 class="panel-title">我的评分</h2>
                <p class="muted small">点击星星修改，再点同一颗可以清零。</p>
              </div>
              <StarRating
                :model-value="item.rating"
                size="1.55rem"
                show-value
                @update:model-value="setRating"
              />
            </div>
          </div>

          <div class="panel card">
            <div class="section-head note-head">
              <h2 class="panel-title">备注</h2>
              <span class="save-hint">输入后自动保存</span>
            </div>
            <textarea
              class="textarea note-input"
              rows="5"
              :value="noteDraft"
              placeholder="写点读后感、观后感，或者记录一句喜欢的台词…"
              @input="onNoteInput"
            ></textarea>
          </div>

          <div class="actions">
<<<<<<< HEAD
            <RouterLink to="/shelf" class="btn" v-tip="'回到收藏库列表'">返回列表</RouterLink>
            <button type="button" class="btn" v-tip="'修改标题、类型、作者和年份'" @click="openEdit">
              ✏️ 编辑信息
            </button>
            <button type="button" class="btn btn-danger" v-tip="'会先进入回收站，可以恢复'" @click="showDelete = true">
              删除这条收藏
            </button>
=======
            <RouterLink to="/shelf" class="btn">返回列表</RouterLink>
            <button type="button" class="btn" @click="openEdit">✏️ 编辑信息</button>
            <button type="button" class="btn btn-danger" @click="showDelete = true">删除这条收藏</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          </div>
        </section>
      </div>

      <Transition name="toast">
        <span v-if="message" class="toast" role="status">{{ message }}</span>
      </Transition>

      <BaseModal v-model="showEdit" title="编辑收藏信息" width="520px">
        <form class="edit-form" @submit.prevent="saveEdit">
          <label class="field">
            <span>标题 *</span>
            <input v-model="editForm.title" class="input" type="text" />
          </label>

          <div class="edit-row">
            <label class="field">
              <span>类型</span>
              <select v-model="editForm.type" class="select">
                <option v-for="option in TYPES" :key="option.key" :value="option.key">
                  {{ option.emoji }} {{ option.label }}
                </option>
              </select>
            </label>
            <label class="field">
              <span>年份</span>
              <input v-model="editForm.year" class="input" type="number" min="1800" max="2100" placeholder="选填" />
            </label>
          </div>

          <label class="field">
            <span>作者 / 导演 / 歌手</span>
            <input v-model="editForm.creator" class="input" type="text" placeholder="选填" />
          </label>

<<<<<<< HEAD
          <label class="field">
            <span>标签</span>
            <input
              v-model="editForm.tagsText"
              class="input"
              type="text"
              placeholder="用逗号分隔，例如：科幻、经典"
            />
          </label>

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          <p class="form-hint">切换类型后，原来的静态封面会替换为自动生成的动态封面。</p>
          <p v-if="editError" class="form-error">⚠️ {{ editError }}</p>

          <button type="submit" class="sr-only">保存修改</button>
        </form>

        <template #footer>
<<<<<<< HEAD
          <button type="button" class="btn btn-ghost" v-tip="'放弃修改并关闭窗口'" @click="showEdit = false">取消</button>
          <button
            type="button"
            class="btn btn-primary"
            :disabled="savingEdit"
            v-tip="'保存标题、类型、作者和年份'"
            @click="saveEdit"
          >
=======
          <button type="button" class="btn btn-ghost" @click="showEdit = false">取消</button>
          <button type="button" class="btn btn-primary" :disabled="savingEdit" @click="saveEdit">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
            {{ savingEdit ? '保存中…' : '保存修改' }}
          </button>
        </template>
      </BaseModal>

<<<<<<< HEAD
      <BaseModal v-model="showDelete" title="移入回收站" width="420px">
        <p>确定要删除《{{ item.title }}》吗？条目会先进入回收站，之后可以在设置页恢复。</p>
        <template #footer>
          <button type="button" class="btn btn-ghost" v-tip="'保留这条收藏'" @click="showDelete = false">取消</button>
          <button type="button" class="btn btn-danger" v-tip="'删除后无法恢复'" @click="confirmDelete">确认删除</button>
=======
      <BaseModal v-model="showDelete" title="确认删除" width="420px">
        <p>确定要删除《{{ item.title }}》吗？删除后无法恢复。</p>
        <template #footer>
          <button type="button" class="btn btn-ghost" @click="showDelete = false">取消</button>
          <button type="button" class="btn btn-danger" @click="confirmDelete">确认删除</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        </template>
      </BaseModal>
    </template>

    <template v-else>
      <div class="card">
        <EmptyState
          emoji="🧭"
          :title="notFound ? '找不到这条收藏' : '加载失败'"
          :description="notFound ? '它可能已经被删除，或者链接不正确。' : loadError"
        >
          <div class="empty-actions">
<<<<<<< HEAD
            <RouterLink to="/shelf" class="btn btn-primary btn-sm" v-tip="'回到收藏库列表'">回到收藏库</RouterLink>
            <button v-if="!notFound" type="button" class="btn btn-sm" v-tip="'重新请求这条收藏'" @click="load">重试</button>
=======
            <RouterLink to="/shelf" class="btn btn-primary btn-sm">回到收藏库</RouterLink>
            <button v-if="!notFound" type="button" class="btn btn-sm" @click="load">重试</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          </div>
        </EmptyState>
      </div>
    </template>
  </div>
</template>

<style scoped>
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

.detail-grid {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 34px;
  align-items: start;
}

.cover-panel {
  position: sticky;
  top: 92px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cover-frame {
  aspect-ratio: 2 / 3;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  background: var(--surface-2);
}

.cover-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-radius: 16px;
}

.cover-meta div {
  display: flex;
  flex-direction: column;
  line-height: 1.4;
}

.cover-meta span {
  font-size: 0.7rem;
  color: var(--text-faint);
}

.cover-meta strong {
  font-size: 0.82rem;
  font-weight: 600;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.type-badge,
.status-badge {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
}

.type-badge {
  background: var(--primary-soft);
  color: var(--primary);
}

.title {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  line-height: 1.18;
  letter-spacing: -0.03em;
}

.byline {
  color: var(--text-soft);
  font-size: 0.98rem;
}

.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.panel {
  padding: 18px 20px;
}

.panel-split {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
}

.panel-title {
  font-size: 1rem;
  font-weight: 700;
}

<<<<<<< HEAD
.date-meta {
  margin-top: 8px;
}

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
.status-switch {
  display: flex;
  gap: 6px;
  padding: 4px;
  border-radius: 13px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.status-btn {
  border: none;
  background: transparent;
  padding: 7px 13px;
  border-radius: 9px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-soft);
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.status-btn:hover {
  color: var(--text);
}

.status-btn.active {
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-sm);
}

.note-head {
  margin-bottom: 10px;
}

.save-hint {
  font-size: 0.74rem;
  color: var(--text-faint);
}

.note-input {
  min-height: 130px;
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 4px;
}

.empty-actions {
  display: flex;
  gap: 10px;
  margin-top: 6px;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 6px;
}

.edit-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-hint {
  font-size: 0.78rem;
  color: var(--text-faint);
}

.form-error {
  padding: 8px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--danger) 10%, transparent);
  color: var(--danger);
  font-size: 0.82rem;
  font-weight: 600;
}

@media (max-width: 860px) {
  .detail-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .cover-panel {
    position: static;
    max-width: 260px;
  }

  .cover-panel .cover-frame {
    max-width: 260px;
  }
}

@media (max-width: 520px) {
  .actions {
    flex-direction: column;
  }

  .actions .btn {
    width: 100%;
  }

  .status-switch {
    width: 100%;
    justify-content: space-between;
  }

  .status-btn {
    flex: 1;
    padding: 8px 6px;
  }

  .edit-row {
    grid-template-columns: 1fr;
  }
}
</style>
