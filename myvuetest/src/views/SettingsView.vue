<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useShelfStore } from '@/stores/shelf'
import { useAuthStore } from '@/stores/auth'
import { useTheme } from '@/composables/useTheme'
import BaseModal from '@/components/BaseModal.vue'

const store = useShelfStore()
const auth = useAuthStore()
const router = useRouter()
const { isDark } = useTheme()

const fileInput = ref(null)
const message = ref('')
const busy = ref(false)
let flashTimer

function flash(text) {
  message.value = text
  clearTimeout(flashTimer)
  flashTimer = setTimeout(() => {
    message.value = ''
  }, 2200)
}

const dataSize = computed(() => {
  const bytes = store.dataSizeBytes
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`
})

function toggleTheme() {
  auth.setTheme(isDark.value ? 'light' : 'dark')
}

async function logout() {
  await auth.logout()
  router.push({ name: 'login' })
}

function triggerImport() {
  fileInput.value?.click()
}

async function onFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) return

  try {
    const text = await file.text()
    const data = JSON.parse(text)
    if (!Array.isArray(data)) throw new Error('文件内容不是数组')
    const count = await store.importData(data)
    flash(`成功导入 ${count} 条收藏`)
  } catch (error) {
    flash(`导入失败：${error.message || '文件格式不正确'}`)
  } finally {
    event.target.value = ''
  }
}

async function exportData() {
  busy.value = true
  try {
    const text = await store.exportData()
    const blob = new Blob([text], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const date = new Date().toISOString().slice(0, 10)
    link.href = url
    link.download = `mini-shelf-${date}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    flash('已导出 JSON 文件')
  } catch (error) {
    flash(`导出失败：${error.message}`)
  } finally {
    busy.value = false
  }
}

const confirmAction = ref(null)
const confirming = ref(false)

const showConfirm = computed({
  get: () => confirmAction.value !== null,
  set: (value) => {
    if (!value) confirmAction.value = null
  },
})

async function runConfirm() {
  confirming.value = true
  try {
    if (confirmAction.value === 'clear') {
      const count = await store.clearData()
      flash(`已清空 ${count} 条收藏`)
    } else {
      const count = await store.resetData()
      flash(`已恢复 ${count} 条示例数据`)
    }
    confirmAction.value = null
  } catch (error) {
    flash(`操作失败：${error.message}`)
  } finally {
    confirming.value = false
  }
}

onMounted(() => store.loadSummary())
onBeforeUnmount(() => clearTimeout(flashTimer))
</script>

<template>
  <div class="page container settings-page">
    <header class="page-head">
      <div>
        <span class="eyebrow">Preferences</span>
        <h1 class="page-title">设置</h1>
        <p class="muted small">所有数据保存在 MySQL，不同账号之间互相隔离。</p>
      </div>
    </header>

    <section class="card setting-card">
      <div class="setting-row">
        <div class="setting-copy">
          <h2>当前账号</h2>
          <p class="muted small">
            {{ auth.user?.nickname || '未登录' }}
            <template v-if="auth.user">（{{ auth.user.username }}）</template>
            · 收藏、评分、主题都保存在数据库
          </p>
        </div>
<<<<<<< HEAD
        <button type="button" class="btn" v-tip="'退出当前账号，数据仍保存在数据库'" @click="logout">退出登录</button>
=======
        <button type="button" class="btn" @click="logout">退出登录</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      </div>
    </section>

    <section class="card setting-card">
      <div class="setting-row">
        <div class="setting-copy">
          <h2>外观主题</h2>
          <p class="muted small">当前为{{ isDark ? '深色' : '浅色' }}模式，选择会保存到你的账号。</p>
        </div>
        <button
          type="button"
          class="switch"
          :class="{ on: isDark }"
          role="switch"
          :aria-checked="isDark"
          aria-label="切换深色模式"
<<<<<<< HEAD
          v-tip="`切换到${isDark ? '浅色' : '深色'}模式，选择会保存到账号`"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          @click="toggleTheme"
        >
          <span class="switch-knob"></span>
        </button>
      </div>
    </section>

    <section class="card setting-card">
      <div class="setting-head">
        <div class="setting-copy">
          <h2>数据管理</h2>
          <p class="muted small">导出后可以备份，或导入到其他账号。</p>
        </div>
        <div class="data-pill">{{ store.total }} 条 · 约 {{ dataSize }}</div>
      </div>

      <div class="setting-actions">
<<<<<<< HEAD
        <button type="button" class="btn" :disabled="busy" v-tip="'下载当前账号全部收藏的 JSON 备份'" @click="exportData">
          {{ busy ? '导出中…' : '⬇️ 导出 JSON' }}
        </button>
        <button type="button" class="btn" v-tip="'用 JSON 文件覆盖当前账号的全部收藏'" @click="triggerImport">
          ⬆️ 导入 JSON
        </button>
=======
        <button type="button" class="btn" :disabled="busy" @click="exportData">
          {{ busy ? '导出中…' : '⬇️ 导出 JSON' }}
        </button>
        <button type="button" class="btn" @click="triggerImport">⬆️ 导入 JSON</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        <input
          ref="fileInput"
          type="file"
          accept="application/json,.json"
          class="file-input"
          @change="onFileChange"
        />
      </div>

      <p class="setting-note">
        导入会覆盖当前账号的全部收藏，文件需要是由本应用导出的 JSON 数组格式。
      </p>
    </section>

<<<<<<< HEAD
    <section class="card setting-card">
      <div class="setting-head">
        <div class="setting-copy">
          <h2>回收站</h2>
          <p class="muted small">删除的收藏会先进入回收站，可以恢复或永久删除。</p>
        </div>
        <div class="data-pill">{{ store.trashCount }} 条</div>
      </div>
      <div class="setting-actions">
        <RouterLink to="/trash" class="btn" v-tip="'查看、恢复或永久删除已删除的收藏'">
          打开回收站 →
        </RouterLink>
      </div>
    </section>

=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
    <section class="card setting-card danger-card">
      <div class="setting-copy">
        <h2>危险操作</h2>
        <p class="muted small">以下操作会直接修改数据库中的收藏，请谨慎使用。</p>
      </div>
      <div class="setting-actions">
<<<<<<< HEAD
        <button type="button" class="btn" v-tip="'用内置示例数据覆盖当前收藏'" @click="confirmAction = 'reset'">
          恢复示例数据
        </button>
        <button type="button" class="btn btn-danger" v-tip="'删除当前账号的全部收藏'" @click="confirmAction = 'clear'">
          清空全部收藏
        </button>
=======
        <button type="button" class="btn" @click="confirmAction = 'reset'">恢复示例数据</button>
        <button type="button" class="btn btn-danger" @click="confirmAction = 'clear'">清空全部收藏</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      </div>
    </section>

    <section class="card setting-card about-card">
      <div class="setting-copy">
        <h2>关于 Mini Shelf</h2>
        <p class="muted small">一个前后端分离 + 数据库持久化的练习项目，封面是根据条目信息生成的 SVG。</p>
      </div>
      <ul class="stack-list">
        <li><span>前端</span><strong>Vue 3 · Router · Pinia</strong></li>
        <li><span>后端</span><strong>Express 5 · Prisma</strong></li>
        <li><span>数据库</span><strong>MySQL 8 · utf8mb4</strong></li>
        <li><span>认证</span><strong>JWT · httpOnly Cookie</strong></li>
      </ul>
    </section>

    <Transition name="toast">
      <span v-if="message" class="toast" role="status">{{ message }}</span>
    </Transition>

    <BaseModal v-model="showConfirm" :title="confirmAction === 'clear' ? '清空全部收藏' : '恢复示例数据'" width="430px">
      <p v-if="confirmAction === 'clear'">
        将删除当前全部 {{ store.total }} 条收藏，且无法恢复，建议先导出备份。
      </p>
      <p v-else>当前的 {{ store.total }} 条收藏会被内置的示例数据覆盖。</p>
      <template #footer>
<<<<<<< HEAD
        <button
          type="button"
          class="btn btn-ghost"
          :disabled="confirming"
          v-tip="'关闭窗口，不做任何修改'"
          @click="showConfirm = false"
        >
          取消
        </button>
=======
        <button type="button" class="btn btn-ghost" :disabled="confirming" @click="showConfirm = false">取消</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        <button
          type="button"
          class="btn"
          :class="confirmAction === 'clear' ? 'btn-danger' : 'btn-primary'"
          :disabled="confirming"
<<<<<<< HEAD
          v-tip="confirmAction === 'clear' ? '确认后无法恢复，建议先导出备份' : '确认用示例数据覆盖当前收藏'"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          @click="runConfirm"
        >
          {{ confirming ? '处理中…' : confirmAction === 'clear' ? '确认清空' : '恢复示例数据' }}
        </button>
      </template>
    </BaseModal>
  </div>
</template>

<style scoped>
.settings-page {
  max-width: 860px;
}

.setting-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 22px 24px;
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.setting-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.setting-copy h2 {
  font-size: 1.02rem;
  font-weight: 700;
}

.setting-copy p {
  margin-top: 3px;
  max-width: 56ch;
}

.setting-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.file-input {
  display: none;
}

.setting-note {
  font-size: 0.78rem;
  color: var(--text-faint);
}

.data-pill {
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.78rem;
  font-weight: 700;
  white-space: nowrap;
}

.switch {
  position: relative;
  width: 54px;
  height: 30px;
  flex: 0 0 auto;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: var(--surface-3);
  cursor: pointer;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease;
}

.switch.on {
  background: var(--primary);
  border-color: transparent;
}

.switch-knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  transition: transform 0.22s ease;
}

.switch.on .switch-knob {
  transform: translateX(24px);
}

.danger-card {
  border-color: color-mix(in srgb, var(--danger) 28%, var(--border));
}

.stack-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 24px;
}

.stack-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px dashed var(--border);
  font-size: 0.84rem;
}

.stack-list span {
  color: var(--text-faint);
}

.stack-list strong {
  font-weight: 600;
}

@media (max-width: 520px) {
  .stack-list {
    grid-template-columns: 1fr;
  }

  .setting-actions .btn {
    flex: 1;
  }
}
</style>
