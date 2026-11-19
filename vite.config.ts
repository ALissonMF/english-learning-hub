import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite publicar em qualquer subpasta (ex.: GitHub Pages em /<repo>/)
export default defineConfig({
  plugins: [react()],
  base: './',
})
