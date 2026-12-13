import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { setUnauthorizedHandler } from './api/http'
import { useAuthStore } from './stores/auth'
<<<<<<< HEAD
import { tooltip } from './directives/tooltip'
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
<<<<<<< HEAD
app.directive('tip', tooltip)
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c

// 登录态失效时统一回登录页，并保留当前路径，登录后可以跳回来
setUnauthorizedHandler(() => {
  const auth = useAuthStore(pinia)
  auth.user = null
  auth.ready = true

  const current = router.currentRoute.value
  if (current.name === 'login') return

  router.replace({
    name: 'login',
    query: current.fullPath === '/' ? {} : { redirect: current.fullPath },
  })
})

app.mount('#app')
