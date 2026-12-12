import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      // 开发时由 Vite 代理到 Express，浏览器侧保持同源，Cookie 才能正常带上
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    // 封面 SVG 放在 public 目录，保持独立文件，不被内联成 base64
    assetsInlineLimit(filePath) {
      if (filePath.endsWith('.svg')) return false
    },
  },
})
