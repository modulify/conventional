import { join } from 'node:path'
import { mergeConfig } from 'vitest/config'

import { coverage } from '../../vitest.common.ts'

import common from './vite.config.common.ts'

export default mergeConfig(common, {
  resolve: {
    alias: {
      '@modulify/conventional-bump': join(import.meta.dirname, '../conventional-bump/src/index.ts'),
      '@modulify/conventional-changelog': join(import.meta.dirname, '../conventional-changelog/src/index.ts'),
      '@modulify/conventional-git': join(import.meta.dirname, '../conventional-git/src/index.ts'),
    },
  },
  test: {
    server: {
      deps: { cacheDir: join(import.meta.dirname, 'artifacts/vitest') },
    },
    coverage: {
      ...coverage,
      include: ['src/**'],
    },
  },
})
