import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'
import { registerUser, uniqueUsername } from './helpers.js'

describe('认证接口', () => {
  it('注册成功后写入登录 Cookie，并能获取当前用户', async () => {
    const { agent, username } = await registerUser({ nickname: '测试昵称' })

    const me = await agent.get('/api/auth/me')
    expect(me.status).toBe(200)
    expect(me.body.user.username).toBe(username)
    expect(me.body.user.nickname).toBe('测试昵称')
    expect(me.body.theme).toBe('light')
    expect(me.body.user.passwordHash).toBeUndefined()
  })

  it('重复用户名返回 409', async () => {
    const username = uniqueUsername('dup')
    const agent = request.agent(app)

    const first = await agent.post('/api/auth/register').send({ username, password: 'secret123' })
    expect(first.status).toBe(201)

    const second = await agent
      .post('/api/auth/register')
      .send({ username, password: 'secret123' })
    expect(second.status).toBe(409)
    expect(second.body.error.code).toBe('CONFLICT')
  })

  it('注册参数不合法时返回 400 和字段信息', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ username: 'a', password: '123' })

    expect(response.status).toBe(400)
    expect(response.body.error.code).toBe('VALIDATION_ERROR')
    expect(response.body.error.fields.username).toBeTruthy()
    expect(response.body.error.fields.password).toBeTruthy()
  })

  it('密码错误返回 401', async () => {
    const { username } = await registerUser()
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username, password: 'wrong-password' })

    expect(response.status).toBe(401)
    expect(response.body.error.code).toBe('UNAUTHORIZED')
  })

  it('退出登录后不能再访问受保护接口', async () => {
    const { agent } = await registerUser()

    const logout = await agent.post('/api/auth/logout')
    expect(logout.status).toBe(204)

    const me = await agent.get('/api/auth/me')
    expect(me.status).toBe(401)
  })

  it('未登录访问条目接口返回 401', async () => {
    const response = await request(app).get('/api/items')
    expect(response.status).toBe(401)
  })

  it('主题偏好保存到数据库，重新登录仍然生效', async () => {
    const { agent, username, password } = await registerUser()

    const saved = await agent.patch('/api/auth/preferences').send({ theme: 'dark' })
    expect(saved.status).toBe(200)
    expect(saved.body.theme).toBe('dark')

    const relogin = await request(app)
      .post('/api/auth/login')
      .send({ username, password })
    expect(relogin.status).toBe(200)
    expect(relogin.body.theme).toBe('dark')
  })
})
