import { describe, expect, it } from 'vitest'
import { itemPayload, registerUser } from './helpers.js'

async function createItem(agent, overrides = {}) {
  const response = await agent.post('/api/items').send(itemPayload(overrides))
  expect(response.status).toBe(201)
  return response.body
}

describe('收藏条目接口', () => {
  it('新增、读取、修改、删除完整流程', async () => {
    const { agent } = await registerUser()

    const created = await createItem(agent, { title: '三体', tags: ['科幻', '中国科幻'] })
    expect(created.type).toBe('book')
    expect(created.status).toBe('doing')
    expect(created.year).toBe(2020)
    expect(created.tags).toEqual(['科幻', '中国科幻'])

    const detail = await agent.get(`/api/items/${created.id}`)
    expect(detail.status).toBe(200)
    expect(detail.body.title).toBe('三体')

    const updated = await agent
      .patch(`/api/items/${created.id}`)
      .send({ title: '三体 II', rating: 5, status: 'done', tags: ['科幻'] })
    expect(updated.status).toBe(200)
    expect(updated.body.title).toBe('三体 II')
    expect(updated.body.rating).toBe(5)
    expect(updated.body.status).toBe('done')
    expect(updated.body.tags).toEqual(['科幻'])

    const removed = await agent.delete(`/api/items/${created.id}`)
    expect(removed.status).toBe(204)

    const missing = await agent.get(`/api/items/${created.id}`)
    expect(missing.status).toBe(404)
  })

  it('修改类型后清空静态封面', async () => {
    const { agent } = await registerUser()
    const created = await createItem(agent, {
      title: '带封面条目',
      coverUrl: '/covers/santi.svg',
    })
    expect(created.coverUrl).toBe('/covers/santi.svg')

    const updated = await agent
      .patch(`/api/items/${created.id}`)
      .send({ type: 'music', coverUrl: '/covers/another.svg' })
    expect(updated.status).toBe(200)
    expect(updated.body.type).toBe('music')
    expect(updated.body.coverUrl).toBe('')
  })

  it('空更新返回 400，不存在的条目返回 404', async () => {
    const { agent } = await registerUser()
    const created = await createItem(agent)

    const empty = await agent.patch(`/api/items/${created.id}`).send({})
    expect(empty.status).toBe(400)

    const missing = await agent.patch('/api/items/not-exists').send({ rating: 3 })
    expect(missing.status).toBe(404)
  })

  it('两个用户的数据互相隔离', async () => {
    const alice = await registerUser()
    const bob = await registerUser()

    const created = await createItem(alice.agent, { title: 'Alice 的书' })

    const bobList = await bob.agent.get('/api/items')
    expect(bobList.status).toBe(200)
    expect(bobList.body.items).toHaveLength(0)

    const bobDetail = await bob.agent.get(`/api/items/${created.id}`)
    expect(bobDetail.status).toBe(404)

    const bobUpdate = await bob.agent.patch(`/api/items/${created.id}`).send({ rating: 1 })
    expect(bobUpdate.status).toBe(404)

    const bobDelete = await bob.agent.delete(`/api/items/${created.id}`)
    expect(bobDelete.status).toBe(404)

    const aliceDetail = await alice.agent.get(`/api/items/${created.id}`)
    expect(aliceDetail.status).toBe(200)
    expect(aliceDetail.body.rating).toBe(4)
  })

  it('筛选、搜索、排序和分页', async () => {
    const { agent } = await registerUser()

    await createItem(agent, {
      title: '银河帝国',
      type: 'book',
      status: 'wish',
      rating: 3,
      tags: ['科幻'],
    })
    await createItem(agent, {
      title: '银翼杀手',
      type: 'movie',
      status: 'done',
      rating: 5,
      tags: ['赛博朋克'],
    })
    await createItem(agent, {
      title: '星际穿越',
      type: 'movie',
      status: 'doing',
      rating: 4,
      creator: '诺兰',
    })

    const movies = await agent.get('/api/items').query({ type: 'movie' })
    expect(movies.body.pagination.total).toBe(2)
    expect(movies.body.items.every((item) => item.type === 'movie')).toBe(true)

    const keyword = await agent.get('/api/items').query({ keyword: '赛博朋克' })
    expect(keyword.body.pagination.total).toBe(1)
    expect(keyword.body.items[0].title).toBe('银翼杀手')

    const sorted = await agent.get('/api/items').query({ sort: 'rating' })
    expect(sorted.body.items.map((item) => item.rating)).toEqual([5, 4, 3])

    const firstPage = await agent.get('/api/items').query({ size: 2, page: 1 })
    expect(firstPage.body.pagination.total).toBe(3)
    expect(firstPage.body.pagination.totalPages).toBe(2)
    expect(firstPage.body.items).toHaveLength(2)

    const secondPage = await agent.get('/api/items').query({ size: 2, page: 2 })
    expect(secondPage.body.items).toHaveLength(1)

    const overflowSize = await agent.get('/api/items').query({ size: 500 })
    expect(overflowSize.status).toBe(400)
  })

  it('统计与数据库中的数据一致', async () => {
    const { agent } = await registerUser()

    await createItem(agent, { type: 'book', status: 'done', rating: 5 })
    await createItem(agent, { type: 'book', status: 'doing', rating: 3 })
    await createItem(agent, { type: 'movie', status: 'wish', rating: 0 })

    const response = await agent.get('/api/stats/summary')
    expect(response.status).toBe(200)

    const stats = response.body
    expect(stats.total).toBe(3)
    expect(stats.done).toBe(1)
    expect(stats.doing).toBe(1)
    expect(stats.wish).toBe(1)
    expect(stats.ratedCount).toBe(2)
    expect(stats.avgRating).toBe(4)
    expect(stats.typeStats).toEqual([
      { key: 'book', count: 2 },
      { key: 'movie', count: 1 },
      { key: 'music', count: 0 },
    ])
    expect(stats.monthlyStats).toHaveLength(6)
    expect(stats.monthlyStats.at(-1).count).toBeGreaterThanOrEqual(3)
    expect(stats.ratingStats.find((row) => row.score === 5).count).toBe(1)
  })

  it('导入非法数据时整体失败，原数据不受影响', async () => {
    const { agent } = await registerUser()
    await createItem(agent, { title: '原有条目' })

    const invalid = await agent.post('/api/items/import').send([{ title: '' }])
    expect(invalid.status).toBe(400)

    const list = await agent.get('/api/items')
    expect(list.body.pagination.total).toBe(1)
    expect(list.body.items[0].title).toBe('原有条目')
  })

  it('导入会整体替换当前收藏', async () => {
    const { agent } = await registerUser()
    await createItem(agent, { title: '将被替换' })

    const imported = await agent.post('/api/items/import').send([
      itemPayload({ title: '导入 A' }),
      itemPayload({ title: '导入 B', type: 'music' }),
    ])
    expect(imported.status).toBe(200)
    expect(imported.body.imported).toBe(2)

    const list = await agent.get('/api/items').query({ size: 100 })
    expect(list.body.pagination.total).toBe(2)
    expect(list.body.items.map((item) => item.title).sort()).toEqual(['导入 A', '导入 B'])
  })

  it('恢复示例数据不与其他账号冲突', async () => {
    const { agent } = await registerUser()

    const reset = await agent.post('/api/items/reset')
    expect(reset.status).toBe(200)
    expect(reset.body.imported).toBe(10)

    const list = await agent.get('/api/items').query({ size: 100 })
    expect(list.body.pagination.total).toBe(10)
    expect(list.body.items.some((item) => item.id === 'santi')).toBe(false)
    expect(list.body.items.some((item) => item.title === '三体')).toBe(true)

    // 再执行一次，仍然只有 10 条
    await agent.post('/api/items/reset')
    const again = await agent.get('/api/items').query({ size: 100 })
    expect(again.body.pagination.total).toBe(10)
  })

  it('导出的 JSON 可以原样重新导入', async () => {
    const { agent } = await registerUser()
    await createItem(agent, { title: '导出一' })

    const exported = await agent.get('/api/items/export')
    expect(exported.status).toBe(200)
    expect(Array.isArray(exported.body)).toBe(true)
    expect(exported.body[0].id).toBeTruthy()

    const reimport = await agent.post('/api/items/import').send(exported.body)
    expect(reimport.status).toBe(200)
    expect(reimport.body.imported).toBe(1)
  })

  it('空收藏库随机接口返回 404，清空接口返回删除数量', async () => {
    const { agent } = await registerUser()

    const empty = await agent.get('/api/items/random')
    expect(empty.status).toBe(404)

    await createItem(agent)
    await createItem(agent)

    const random = await agent.get('/api/items/random')
    expect(random.status).toBe(200)
    expect(random.body.id).toBeTruthy()

    const cleared = await agent.delete('/api/items')
    expect(cleared.status).toBe(200)
    expect(cleared.body.deleted).toBe(2)
  })
<<<<<<< HEAD

  it('已移除的进度字段会被拒绝', async () => {
    const { agent } = await registerUser()

    const created = await agent
      .post('/api/items')
      .send(itemPayload({ progressCurrent: 20, progressTotal: 100 }))
    expect(created.status).toBe(400)

    const item = await createItem(agent)
    expect(item.progressCurrent).toBeUndefined()
    expect(item.progressTotal).toBeUndefined()

    const patched = await agent.patch(`/api/items/${item.id}`).send({ progressCurrent: 10 })
    expect(patched.status).toBe(400)
  })

  it('状态切换自动维护开始与完成时间', async () => {
    const { agent } = await registerUser()

    const doing = await createItem(agent, { status: 'doing' })
    expect(doing.startedAt).toBeTruthy()
    expect(doing.finishedAt).toBeNull()

    const done = await agent.patch(`/api/items/${doing.id}`).send({ status: 'done' })
    expect(done.status).toBe(200)
    expect(done.body.startedAt).toBe(doing.startedAt)
    expect(done.body.finishedAt).toBeTruthy()

    const wish = await agent.patch(`/api/items/${doing.id}`).send({ status: 'wish' })
    expect(wish.body.startedAt).toBeNull()
    expect(wish.body.finishedAt).toBeNull()
  })

  it('删除进入回收站，支持恢复、永久删除和清空', async () => {
    const { agent } = await registerUser()
    const first = await createItem(agent, { title: '回收站一' })
    const second = await createItem(agent, { title: '回收站二' })

    await agent.delete(`/api/items/${first.id}`).expect(204)
    await agent.delete(`/api/items/${second.id}`).expect(204)

    const active = await agent.get('/api/items')
    expect(active.body.pagination.total).toBe(0)

    const trash = await agent.get('/api/items/trash')
    expect(trash.status).toBe(200)
    expect(trash.body.items).toHaveLength(2)
    expect(trash.body.items.every((item) => item.deletedAt)).toBe(true)

    const missing = await agent.get(`/api/items/${first.id}`)
    expect(missing.status).toBe(404)

    const restored = await agent.post(`/api/items/${first.id}/restore`)
    expect(restored.status).toBe(200)
    expect(restored.body.id).toBe(first.id)
    expect(restored.body.deletedAt).toBeNull()

    const afterRestore = await agent.get('/api/items')
    expect(afterRestore.body.pagination.total).toBe(1)

    const permanent = await agent.delete(`/api/items/${second.id}/permanent`)
    expect(permanent.status).toBe(204)

    const permanentActive = await agent.delete(`/api/items/${first.id}/permanent`)
    expect(permanentActive.status).toBe(404)

    await agent.delete(`/api/items/${first.id}`).expect(204)
    const emptied = await agent.delete('/api/items/trash')
    expect(emptied.status).toBe(200)
    expect(emptied.body.deleted).toBe(1)

    const emptyTrash = await agent.get('/api/items/trash')
    expect(emptyTrash.body.items).toHaveLength(0)
  })

  it('回收站条目不计入统计和导出', async () => {
    const { agent } = await registerUser()
    const kept = await createItem(agent, { title: '保留' })
    const removed = await createItem(agent, { title: '删除' })

    await agent.delete(`/api/items/${removed.id}`)

    const stats = await agent.get('/api/stats/summary')
    expect(stats.body.total).toBe(1)
    expect(stats.body.trashCount).toBe(1)

    const exported = await agent.get('/api/items/export')
    expect(exported.body).toHaveLength(1)
    expect(exported.body[0].id).toBe(kept.id)

    const random = await agent.get('/api/items/random')
    expect(random.body.id).toBe(kept.id)
  })
=======
>>>>>>> 59f19b4d8ce286213ca0661b422d3bc352377a4c
})
