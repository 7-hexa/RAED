import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/RAED/' : '/',
  plugins: [react()],
  server: {
    proxy: {
      '/kick-api': {
        target: 'https://kick.com',
        changeOrigin: true,
        secure: true,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
          Accept: 'application/json',
        },
        rewrite: (path) => path.replace(/^\/kick-api/, '/api/v2/channels'),
      },
    },
  },
}))
