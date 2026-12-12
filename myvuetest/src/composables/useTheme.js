import { computed, ref, watchEffect } from 'vue'

const initial = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
const theme = ref(initial)

// 模块级单例：任意组件调用 useTheme 拿到的都是同一份状态
watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})

export function applyTheme(value) {
  theme.value = value === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  function setTheme(next) {
    applyTheme(next)
  }

  function toggleTheme() {
    setTheme(isDark.value ? 'light' : 'dark')
  }

  return { theme, isDark, setTheme, toggleTheme }
}
