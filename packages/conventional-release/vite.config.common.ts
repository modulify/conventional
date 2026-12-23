import { defineConfig } from 'vite'
import { join } from 'node:path'

export default defineConfig({
  cacheDir: join(import.meta.dirname, './artifacts/vite'),
  resolve: {
    alias: {
      '@': join(import.meta.dirname, './src/'),
      '~tests': join(import.meta.dirname, './tests/'),
      '~types': join(import.meta.dirname, './types/'),
    },
  },
})
