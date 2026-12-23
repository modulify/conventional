import { join } from 'node:path'
import { mergeConfig } from 'vitest/config'

import { coverage } from '../../vitest.common.ts'

import common from './vite.config.common.ts'

export default mergeConfig(common, {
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
