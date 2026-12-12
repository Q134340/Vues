import request from 'supertest'
import { app } from '../src/app.js'

let counter = 0

export function uniqueUsername(prefix = 'tester') {
  counter += 1
  return `${prefix}_${Date.now().toString(36)}_${counter}`
}

export async function registerUser(overrides = {}) {
  const username = overrides.username || uniqueUsername()
  const password = overrides.password || 'secret123'
  const agent = request.agent(app)

  const response = await agent.post('/api/auth/register').send({
    username,
    password,
    nickname: overrides.nickname,
  })

  if (response.status !== 201) {
    throw new Error(`注册测试用户失败：${response.status} ${JSON.stringify(response.body)}`)
  }

  return { agent, username, password, user: response.body.user }
}

export function itemPayload(overrides = {}) {
  return {
    title: '测试条目',
    type: 'book',
    creator: '测试作者',
    year: 2020,
    status: 'doing',
    rating: 4,
    note: '用于测试的备注',
    tags: ['测试', '自动化'],
    ...overrides,
  }
}
