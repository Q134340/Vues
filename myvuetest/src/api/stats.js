import { http } from './http'

export const statsApi = {
  summary() {
    return http.get('/stats/summary')
  },
}
