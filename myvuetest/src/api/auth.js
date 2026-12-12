import { http } from './http'

export const authApi = {
  me() {
    return http.get('/auth/me')
  },
  login(payload) {
    return http.post('/auth/login', payload)
  },
  register(payload) {
    return http.post('/auth/register', payload)
  },
  logout() {
    return http.post('/auth/logout')
  },
  updateTheme(theme) {
    return http.patch('/auth/preferences', { theme })
  },
}
