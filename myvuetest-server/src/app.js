import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { ApiError } from './lib/ApiError.js'
import { requireAuth } from './middleware/auth.js'
import { errorHandler } from './middleware/error.js'
import authRoutes from './routes/auth.routes.js'
import itemsRoutes from './routes/items.routes.js'
import statsRoutes from './routes/stats.routes.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(here, '../../myvuetest/dist')

export const app = express()

app.disable('x-powered-by')
// 本地 http 部署时 CSP 的 upgrade-insecure-requests 会干扰资源加载，这里只保留其余安全头
app.use(helmet({ contentSecurityPolicy: false }))
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  }),
)
if (env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}
app.use(express.json({ limit: '2mb' }))
app.use(cookieParser())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() })
})

app.use('/api/auth', authRoutes)
app.use('/api/items', requireAuth, itemsRoutes)
app.use('/api/stats', requireAuth, statsRoutes)

// 未匹配到的 /api 请求统一返回 JSON，而不是前端的 index.html
app.use('/api', (req, res, next) => {
  next(ApiError.notFound('接口不存在'))
})

if (env.NODE_ENV === 'production' && existsSync(distDir)) {
  app.use(express.static(distDir))
  // Express 5 不再支持字符串 '*'，用正则兜底 SPA 深链接
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

app.use(errorHandler)
