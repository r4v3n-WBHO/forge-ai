import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vitejs.dev/config/
// GitHub Pages project site serves from /forge-ai/, so production builds use
// that base. Dev (`command === 'serve'`) stays at '/' for clean local URLs.
// When a custom domain is added later, change PROD_BASE to '/'.
const PROD_BASE = '/forge-ai/'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? PROD_BASE : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
  },
}))
