import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps asset paths relative so the production build also runs
// inside the preview artifact (served from a nested path).
export default defineConfig({
  plugins: [react()],
  base: './',
})
