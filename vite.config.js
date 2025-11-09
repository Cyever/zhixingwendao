import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_PROXY_TARGET || 'https://m1.apifoxmock.com/m1/6975054-6692406-default',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''), // 去掉 /api 前缀
      },
    },
  },
})

