import { ApiError } from '../lib/ApiError.js'
import { COOKIE_NAME, verifyToken } from '../lib/jwt.js'
import { prisma } from '../lib/prisma.js'

export async function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME]

  if (!token) {
    return next(ApiError.unauthorized())
  }

  let payload
  try {
    payload = verifyToken(token)
  } catch {
    return next(ApiError.unauthorized('登录已过期，请重新登录'))
  }

  const userId = Number(payload.sub)
  if (!Number.isInteger(userId)) {
    return next(ApiError.unauthorized())
  }

  // 用户可能已被删除，避免旧 token 继续可用
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true },
  })

  if (!user) {
    return next(ApiError.unauthorized('账号不存在，请重新登录'))
  }

  req.userId = userId
  next()
}
