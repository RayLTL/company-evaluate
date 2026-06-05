import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api/airscript': {
        target: 'https://www.kdocs.cn',
        changeOrigin: true,
        rewrite: (p: string) => p.replace(/^\/api\/airscript/, ''),
        headers: {
          Origin: 'https://www.kdocs.cn',
          Referer: 'https://www.kdocs.cn/',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      },
    },
  },
})
