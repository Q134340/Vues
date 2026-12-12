import { app } from './app.js'
import { env } from './config/env.js'
import { prisma } from './lib/prisma.js'

const server = app.listen(env.PORT, () => {
  console.log(`Mini Shelf API 已启动：http://localhost:${env.PORT}/api/health`)
})

async function shutdown(signal) {
  console.log(`\n收到 ${signal}，正在关闭服务…`)
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
