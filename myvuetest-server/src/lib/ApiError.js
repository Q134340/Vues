export class ApiError extends Error {
  constructor(status, code, message, fields) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fields = fields
  }

  static badRequest(message, fields) {
    return new ApiError(400, 'VALIDATION_ERROR', message, fields)
  }

  static unauthorized(message = '请先登录') {
    return new ApiError(401, 'UNAUTHORIZED', message)
  }

  static notFound(message = '资源不存在') {
    return new ApiError(404, 'NOT_FOUND', message)
  }

  static conflict(message) {
    return new ApiError(409, 'CONFLICT', message)
  }
}
