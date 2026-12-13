import { http } from './http'

export const itemsApi = {
  list(params) {
    return http.get('/items', params)
  },
  get(id) {
    return http.get(`/items/${encodeURIComponent(id)}`)
  },
  create(payload) {
    return http.post('/items', payload)
  },
  update(id, patch) {
    return http.patch(`/items/${encodeURIComponent(id)}`, patch)
  },
  remove(id) {
    return http.del(`/items/${encodeURIComponent(id)}`)
  },
  trash() {
    return http.get('/items/trash')
  },
  restore(id) {
    return http.post(`/items/${encodeURIComponent(id)}/restore`)
  },
  removePermanently(id) {
    return http.del(`/items/${encodeURIComponent(id)}/permanent`)
  },
  emptyTrash() {
    return http.del('/items/trash')
  },
  random() {
    return http.get('/items/random')
  },
  exportAll() {
    return http.get('/items/export')
  },
  importAll(list) {
    return http.post('/items/import', list)
  },
  reset() {
    return http.post('/items/reset')
  },
  clear() {
    return http.del('/items')
  },
}
