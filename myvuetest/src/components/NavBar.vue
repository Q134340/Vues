<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const { isDark } = useTheme()

const links = [
<<<<<<< HEAD
  { to: '/', label: '首页', tip: '回到概览，查看统计和最近添加' },
  { to: '/shelf', label: '收藏库', tip: '浏览、搜索和管理全部收藏' },
  { to: '/stats', label: '统计', tip: '查看类型、状态和月度分布' },
  { to: '/settings', label: '设置', tip: '账号、主题与数据导入导出' },
=======
  { to: '/', label: '首页' },
  { to: '/shelf', label: '收藏库' },
  { to: '/stats', label: '统计' },
  { to: '/settings', label: '设置' },
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
]

const isLoginPage = computed(() => route.name === 'login')
const displayName = computed(() => auth.user?.nickname || auth.user?.username || '')

function isActive(link) {
  if (link.to === '/') return route.path === '/'
  return route.path === link.to || route.path.startsWith(`${link.to}/`)
}

function toggleTheme() {
  auth.setTheme(isDark.value ? 'light' : 'dark')
}

async function logout() {
  await auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <header class="nav">
    <div class="container nav-inner">
<<<<<<< HEAD
      <RouterLink to="/" class="brand" v-tip="'Mini Shelf · 书影音收藏馆'">
=======
      <RouterLink to="/" class="brand">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        <span class="brand-mark" aria-hidden="true">
          <span class="brand-book"></span>
        </span>
        <span class="brand-text">
          <strong>Mini Shelf</strong>
          <small>书影音收藏馆</small>
        </span>
      </RouterLink>

      <nav v-if="!isLoginPage" class="links" aria-label="主导航">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ active: isActive(link) }"
<<<<<<< HEAD
          v-tip="link.tip"
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="nav-right">
        <button
          v-if="auth.isAuthenticated"
          type="button"
          class="theme-btn"
<<<<<<< HEAD
          v-tip="isDark ? '切换到浅色模式' : '切换到深色模式'"
=======
          :title="isDark ? '切换到浅色模式' : '切换到深色模式'"
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
          @click="toggleTheme"
        >
          {{ isDark ? '☀️' : '🌙' }}
        </button>

        <template v-if="auth.isAuthenticated">
<<<<<<< HEAD
          <span class="user-chip" v-tip="`当前账号：${auth.user.username}`">
            <span class="user-dot" aria-hidden="true"></span>
            {{ displayName }}
          </span>
          <button type="button" class="logout-btn" v-tip="'退出当前账号，数据仍保存在数据库'" @click="logout">退出</button>
        </template>

        <RouterLink v-else-if="!isLoginPage" to="/login" class="nav-link login-link" v-tip="'登录或注册账号'">
=======
          <span class="user-chip" :title="`当前账号：${auth.user.username}`">
            <span class="user-dot" aria-hidden="true"></span>
            {{ displayName }}
          </span>
          <button type="button" class="logout-btn" @click="logout">退出</button>
        </template>

        <RouterLink v-else-if="!isLoginPage" to="/login" class="nav-link login-link">
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
          登录
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--nav-bg);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(14px);
}

.nav-inner {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 66px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
}

.brand-mark {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: linear-gradient(140deg, #7f6cff, #3d2c8f);
  box-shadow: 0 8px 18px rgba(109, 90, 224, 0.35);
  overflow: hidden;
}

.brand-book {
  position: absolute;
  inset: 9px 10px 9px 9px;
  border-radius: 2px 5px 5px 2px;
  background: rgba(255, 255, 255, 0.92);
}

.brand-book::after {
  content: '';
  position: absolute;
  left: 7px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: rgba(61, 44, 143, 0.35);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-text strong {
  font-size: 0.98rem;
  letter-spacing: -0.01em;
}

.brand-text small {
  font-size: 0.68rem;
  color: var(--text-faint);
  letter-spacing: 0.08em;
}

.links {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}

.links::-webkit-scrollbar {
  display: none;
}

.nav-link {
  padding: 7px 14px;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-soft);
  white-space: nowrap;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.nav-link.active {
  color: var(--primary);
  background: var(--primary-soft);
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  flex: 0 0 auto;
}

.theme-btn {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--surface);
  cursor: pointer;
  font-size: 1rem;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

.theme-btn:hover {
  transform: rotate(16deg);
  border-color: var(--primary);
}

.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 150px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: #2fbf71;
  box-shadow: 0 0 0 3px rgba(47, 191, 113, 0.16);
}

.logout-btn {
  padding: 6px 10px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--text-faint);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.logout-btn:hover {
  background: var(--surface-2);
  color: var(--danger);
}

.login-link {
  color: var(--primary);
  background: var(--primary-soft);
}

@media (max-width: 720px) {
  .nav-inner {
    gap: 10px;
    height: 60px;
  }

  .brand-text small {
    display: none;
  }

  .nav-link {
    padding: 6px 10px;
    font-size: 0.82rem;
  }

  .user-chip {
    max-width: 84px;
    padding: 5px 9px;
  }

  .logout-btn {
    padding: 5px 6px;
  }
}

@media (max-width: 560px) {
  .links {
    gap: 0;
  }

  .theme-btn {
    width: 34px;
    height: 34px;
  }
}
</style>
