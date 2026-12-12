import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { authApi } from '@/api/auth'
import { applyTheme } from '@/composables/useTheme'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const theme = ref(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const ready = ref(false)
  const loading = ref(false)

  let booting = null

  const isAuthenticated = computed(() => Boolean(user.value))

  function setLocalTheme(next) {
    const value = next === 'dark' ? 'dark' : 'light'
    theme.value = value
    applyTheme(value)
  }

  function applySession(data) {
    user.value = data.user
    setLocalTheme(data.theme)
  }

  // 整个应用只请求一次 /auth/me，并发调用共用同一个 Promise
  function bootstrap(force = false) {
    if (ready.value && !force) return Promise.resolve(user.value)
    if (booting) return booting

    booting = (async () => {
      try {
        applySession(await authApi.me())
      } catch {
        user.value = null
      } finally {
        ready.value = true
        booting = null
      }
      return user.value
    })()

    return booting
  }

  async function login(payload) {
    loading.value = true
    try {
      const data = await authApi.login(payload)
      applySession(data)
      ready.value = true
      return data.user
    } finally {
      loading.value = false
    }
  }

  async function register(payload) {
    loading.value = true
    try {
      const data = await authApi.register(payload)
      applySession(data)
      ready.value = true
      return data.user
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      await authApi.logout()
    } finally {
      user.value = null
      ready.value = true
    }
  }

  async function setTheme(next) {
    const value = next === 'dark' ? 'dark' : 'light'
    setLocalTheme(value)
    if (!user.value) return
    try {
      await authApi.updateTheme(value)
    } catch {
      // 主题已先应用到界面，保存失败不阻塞操作，下次登录仍会读到数据库里的旧值
    }
  }

  return {
    user,
    theme,
    ready,
    loading,
    isAuthenticated,
    bootstrap,
    login,
    register,
    logout,
    setTheme,
  }
})
