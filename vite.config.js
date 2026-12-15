import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    // the API runs separately (server/) on port 5001
    proxy: { '/api': 'http://127.0.0.1:5001' },
  },
})
