import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/data': { target: 'https://history.openweathermap.org', changeOrigin: true } }
  }
})
