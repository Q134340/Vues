import { Prisma } from '@prisma/client'
import { env } from '../config/env.js'
import { ApiError } from '../lib/ApiError.js'

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)

  let status = 500
  let code = 'INTERNAL_ERROR'
  let message = '服务器开小差了，请稍后再试'
  let fields

  if (error instanceof ApiError) {
    status = error.status
    code = error.code
    message = error.message
    fields = error.fields
  } else if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      status = 409
      code = 'CONFLICT'
      message = '数据已存在，请检查后重试'
    } else if (error.code === 'P2025') {
      status = 404
      code = 'NOT_FOUND'
      message = '资源不存在'
    } else if (error.code === 'P2003') {
      status = 400
      code = 'VALIDATION_ERROR'
      message = '关联的数据不存在'
    }
  } else if (error?.type === 'entity.parse.failed') {
    status = 400
    code = 'VALIDATION_ERROR'
    message = '请求体不是合法的 JSON'
  }

  if (status >= 500) {
    console.error('[server error]', error)
  }

  const body = { error: { code, message } }
  if (fields) body.error.fields = fields
  if (env.NODE_ENV === 'development' && status >= 500) {
    body.error.stack = error.stack
  }

  res.status(status).json(body)
}
