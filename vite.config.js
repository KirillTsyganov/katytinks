import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  // Project pages are served from /<repo>/, so assets need that prefix.
  base: '/katytinks/',
  plugins: [vue()],
})
