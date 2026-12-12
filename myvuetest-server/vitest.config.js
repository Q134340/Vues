import 'dotenv/config'
import { defineConfig } from 'vitest/config'

const testDatabaseUrl = process.env.TEST_DATABASE_URL

if (!testDatabaseUrl) {
  throw new Error('缺少 TEST_DATABASE_URL，请先按 .env.example 配置测试库')
}

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    globalSetup: './tests/global-setup.js',
    fileParallelism: false,
    testTimeout: 20000,
    hookTimeout: 30000,
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: testDatabaseUrl,
      JWT_SECRET:
        process.env.JWT_SECRET || 'test-only-secret-please-change-0123456789abcdef',
    },
  },
})
