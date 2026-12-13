<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const mode = ref('login')
const form = ref({ username: '', password: '', nickname: '' })
const error = ref('')
const fieldErrors = ref({})

const isLogin = computed(() => mode.value === 'login')
const submitLabel = computed(() => (isLogin.value ? '登录' : '注册并开始收藏'))

function switchMode(next) {
  mode.value = next
  error.value = ''
  fieldErrors.value = {}
}

function fillDemo() {
  form.value.username = 'demo'
  form.value.password = 'demo123456'
  mode.value = 'login'
  error.value = ''
}

async function submit() {
  error.value = ''
  fieldErrors.value = {}

  const username = form.value.username.trim()
  const password = form.value.password

  if (!username) {
    fieldErrors.value = { username: '请输入用户名' }
    return
  }
  if (!password) {
    fieldErrors.value = { password: '请输入密码' }
    return
  }

  try {
    if (isLogin.value) {
      await auth.login({ username, password })
    } else {
      await auth.register({
        username,
        password,
        nickname: form.value.nickname.trim() || undefined,
      })
    }

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect.startsWith('/') ? redirect : '/')
  } catch (err) {
    error.value = err.message || '操作失败，请稍后再试'
    fieldErrors.value = err.fields || {}
  }
}
</script>

<template>
  <div class="page container login-page">
    <section class="login-intro">
      <span class="eyebrow">MINI SHELF</span>
      <h1>把喜欢的书、影、音<br />收进同一个地方</h1>
      <p class="intro-desc">
<<<<<<< HEAD
        多用户收藏管理：每个人都有自己的收藏库和评分。数据保存在 MySQL，换设备登录同一账号也能看到。
=======
        多用户收藏管理：每个人都有自己的收藏库、评分和阅读进度。数据保存在 MySQL，换设备登录同一账号也能看到。
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      </p>
      <ul class="intro-list">
        <li><span>📚</span> 图书、电影、音乐统一管理</li>
        <li><span>⭐</span> 星级评分、阅读状态与备注</li>
        <li><span>📊</span> 类型、状态、月度统计一目了然</li>
      </ul>
      <div class="intro-covers" aria-hidden="true">
        <span class="cover-chip chip-1">书</span>
        <span class="cover-chip chip-2">影</span>
        <span class="cover-chip chip-3">音</span>
      </div>
    </section>

    <section class="login-panel card">
      <div class="tabs" role="tablist">
        <button
          type="button"
          class="tab"
          :class="{ active: isLogin }"
          role="tab"
          :aria-selected="isLogin"
<<<<<<< HEAD
          v-tip="'使用已有账号登录'"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          @click="switchMode('login')"
        >
          登录
        </button>
        <button
          type="button"
          class="tab"
          :class="{ active: !isLogin }"
          role="tab"
          :aria-selected="!isLogin"
<<<<<<< HEAD
          v-tip="'创建一个新的收藏账号'"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          @click="switchMode('register')"
        >
          注册
        </button>
      </div>

      <div class="panel-head">
        <h2>{{ isLogin ? '欢迎回来' : '创建你的收藏馆' }}</h2>
        <p class="muted small">
          {{ isLogin ? '登录后继续管理你的收藏。' : '注册后会自动创建属于你的空收藏库。' }}
        </p>
      </div>

      <form class="login-form" @submit.prevent="submit">
        <label class="field">
          <span>用户名</span>
          <input
            v-model="form.username"
            class="input"
            type="text"
            autocomplete="username"
            placeholder="3–20 位字母、数字或下划线"
            autofocus
          />
          <small v-if="fieldErrors.username" class="field-error">{{ fieldErrors.username }}</small>
        </label>

        <label v-if="!isLogin" class="field">
          <span>昵称 <em>选填</em></span>
          <input v-model="form.nickname" class="input" type="text" placeholder="显示在导航栏的名字" />
        </label>

        <label class="field">
          <span>密码</span>
          <input
            v-model="form.password"
            class="input"
            type="password"
            :autocomplete="isLogin ? 'current-password' : 'new-password'"
            :placeholder="isLogin ? '输入密码' : '至少 6 位'"
          />
          <small v-if="fieldErrors.password" class="field-error">{{ fieldErrors.password }}</small>
        </label>

        <p v-if="error" class="form-error" role="alert">⚠️ {{ error }}</p>

<<<<<<< HEAD
        <button
          type="submit"
          class="btn btn-primary login-submit"
          :disabled="auth.loading"
          v-tip="isLogin ? '登录并进入收藏馆' : '创建账号并自动登录'"
        >
=======
        <button type="submit" class="btn btn-primary login-submit" :disabled="auth.loading">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          {{ auth.loading ? '请稍候…' : submitLabel }}
        </button>
      </form>

      <div class="demo-box">
        <div>
          <strong>想先看看效果？</strong>
          <span class="muted small">演示账号 demo / demo123456</span>
        </div>
<<<<<<< HEAD
        <button type="button" class="btn btn-sm" v-tip="'自动填入演示账号 demo / demo123456'" @click="fillDemo">
          填入演示账号
        </button>
=======
        <button type="button" class="btn btn-sm" @click="fillDemo">填入演示账号</button>
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
      </div>
    </section>
  </div>
</template>

<style scoped>
.login-page {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(360px, 460px);
  gap: 42px;
  align-items: center;
  min-height: calc(100vh - 180px);
  padding-top: 12px;
  padding-bottom: 40px;
}

.login-intro {
  position: relative;
  padding: 44px 44px 40px;
  border-radius: 30px;
  overflow: hidden;
  color: #fff;
  background:
    radial-gradient(560px 320px at 88% 6%, rgba(255, 255, 255, 0.2), transparent 62%),
    linear-gradient(138deg, #6d5ae0 0%, #4a35b5 56%, #281b6b 100%);
  box-shadow: 0 26px 64px rgba(72, 52, 173, 0.3);
}

.login-intro::after {
  content: '';
  position: absolute;
  width: 360px;
  height: 360px;
  right: -120px;
  bottom: -190px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow:
    0 0 0 52px rgba(255, 255, 255, 0.05),
    0 0 0 104px rgba(255, 255, 255, 0.03);
  pointer-events: none;
}

.login-intro .eyebrow {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.12);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.18em;
}

.login-intro h1 {
  margin-top: 18px;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  line-height: 1.26;
  letter-spacing: -0.02em;
}

.intro-desc {
  margin-top: 16px;
  max-width: 46ch;
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.94rem;
}

.intro-list {
  list-style: none;
  margin: 26px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.86);
}

.intro-list li {
  display: flex;
  align-items: center;
  gap: 10px;
}

.intro-list span {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.14);
  font-size: 0.9rem;
}

.intro-covers {
  position: relative;
  display: flex;
  gap: 6px;
  margin-top: 30px;
  height: 20px;
  opacity: 0.9;
}

.cover-chip {
  position: absolute;
  top: -70px;
  display: grid;
  place-items: center;
  width: 54px;
  height: 78px;
  border-radius: 8px;
  border: 2px solid rgba(255, 255, 255, 0.66);
  background: rgba(255, 255, 255, 0.18);
  font-size: 1rem;
  font-weight: 700;
  backdrop-filter: blur(2px);
  box-shadow: 0 14px 26px rgba(16, 9, 48, 0.28);
}

.chip-1 {
  right: 118px;
  transform: rotate(-9deg);
}

.chip-2 {
  right: 66px;
  top: -82px;
  z-index: 2;
}

.chip-3 {
  right: 14px;
  transform: rotate(9deg);
}

.login-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 26px 28px 24px;
  border-radius: 24px;
  box-shadow: var(--shadow-lg);
}

.tabs {
  display: flex;
  gap: 6px;
  padding: 4px;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.tab {
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--text-soft);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.tab.active {
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-sm);
}

.panel-head h2 {
  font-size: 1.35rem;
  letter-spacing: -0.02em;
}

.panel-head p {
  margin-top: 4px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field em {
  font-style: normal;
  color: var(--text-faint);
  font-weight: 400;
}

.field-error {
  font-size: 0.76rem;
  color: var(--danger);
}

.form-error {
  padding: 9px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--danger) 10%, transparent);
  color: var(--danger);
  font-size: 0.82rem;
  font-weight: 600;
}

.login-submit {
  width: 100%;
  margin-top: 2px;
  padding: 11px;
  font-size: 0.94rem;
}

.demo-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 16px;
  border-top: 1px dashed var(--border);
}

.demo-box div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.82rem;
}

@media (max-width: 900px) {
  .login-page {
    grid-template-columns: 1fr;
    gap: 20px;
    min-height: 0;
  }

  .login-intro {
    padding: 32px 26px;
    border-radius: 24px;
  }

  .intro-covers {
    display: none;
  }
}

@media (max-width: 520px) {
  .login-panel {
    padding: 20px 18px;
  }

  .login-intro h1 {
    font-size: 1.6rem;
  }
}
</style>
