import { defineConfig } from 'vitest/config'
import { join } from 'node:path'

import { coverage } from './vitest.common.ts'

export default defineConfig({
    cacheDir: join(import.meta.dirname, 'artifacts/vite'),
    test: {
        coverage: {
            ...coverage,
            include: ['packages/*/src/**'],
            exclude: ['**/*.njk'],
        },
        projects: ['packages/*'],
    },
})
