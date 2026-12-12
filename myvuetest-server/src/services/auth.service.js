import { ApiError } from '../lib/ApiError.js'
import { hashPassword, verifyPassword } from '../lib/password.js'
import { prisma } from '../lib/prisma.js'
import { serializeUser } from '../utils/serialize.js'

export async function register({ username, password, nickname }) {
  const existing = await prisma.user.findUnique({ where: { username } })
  if (existing) {
    throw ApiError.conflict('这个用户名已经被占用了')
  }

  const passwordHash = await hashPassword(password)

  const user = await prisma.user.create({
    data: {
      username,
      passwordHash,
      nickname: nickname?.trim() || username,
      theme: 'light',
    },
  })

  return { user: serializeUser(user), theme: user.theme }
}

export async function login({ username, password }) {
  const user = await prisma.user.findUnique({ where: { username } })

  // 用户不存在和密码错误返回同样的提示，避免暴露账号是否存在
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    throw new ApiError(401, 'UNAUTHORIZED', '用户名或密码不正确')
  }

  return { user: serializeUser(user), theme: user.theme }
}

export async function getProfile(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw ApiError.unauthorized('账号不存在，请重新登录')
  return { user: serializeUser(user), theme: user.theme }
}

export async function updatePreferences(userId, theme) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { theme },
  })
  return { user: serializeUser(user), theme: user.theme }
}
