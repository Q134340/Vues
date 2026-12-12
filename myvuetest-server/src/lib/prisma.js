import { env } from '../config/env.js'
import { PrismaClient } from '@prisma/client'

// 开发环境下 --watch 会反复重启进程，复用全局实例避免连接数被撑爆
const globalForPrisma = globalThis

export const prisma =
  globalForPrisma.__miniShelfPrisma ||
  new PrismaClient({
    log: env.NODE_ENV === 'test' ? [] : ['warn', 'error'],
  })

if (env.NODE_ENV !== 'production') {
  globalForPrisma.__miniShelfPrisma = prisma
}
