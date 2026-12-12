import { ApiError } from '../lib/ApiError.js'

/**
 * 用 Zod schema 校验请求数据，结果写入 req.validated[source]
 * 不直接覆盖 req.query（Express 5 中是只读 getter）
 */
export function validate(schema, source = 'body') {
  return (req, res, next) => {
    const result = schema.safeParse(req[source])

    if (!result.success) {
      const fields = {}
      for (const issue of result.error.issues) {
        const key = issue.path.length ? issue.path.join('.') : source
        if (!fields[key]) fields[key] = issue.message
      }
      return next(ApiError.badRequest('提交的数据不合法', fields))
    }

    req.validated = req.validated || {}
    req.validated[source] = result.data
    next()
  }
}
