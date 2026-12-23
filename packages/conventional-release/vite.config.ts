import {
  defineConfig,
  mergeConfig,
} from 'vite'

import { resolve } from 'node:path'

import dts from 'unplugin-dts/vite'

import common from './vite.config.common.ts'

import manifest from './package.json' with { type: 'json' }

const { dependencies, name, peerDependencies } = manifest

const packages = [
  ...Object.keys(dependencies),
  ...Object.keys(peerDependencies),
]

function isExternal (id: string) {
  return /^node:[a-zA-Z]+/.test(id)
    || packages.some((name) => id === name || id.startsWith(`${name}/`))
}

export default mergeConfig(common, defineConfig({
  build: {
    lib: {
      name,
      formats: ['es'],
      entry: {
        'cli': resolve(import.meta.dirname, './src/cli.ts'),
        'index': resolve(import.meta.dirname, './src/index.ts'),
      },
    },
    minify: false,
    rolldownOptions: {
      external: isExternal,
      output: {
        assetFileNames: 'dist/assets/[name]-[hash][extname]',
        dir: import.meta.dirname,
        entryFileNames: ({ name }) => name === 'cli'
            ? 'bin/cli.mjs'
            : 'dist/[name].mjs',
        exports: 'named',
        format: 'es',
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
    },
  },

  plugins: [
    dts({
      entryRoot: 'src',
      exclude: [
        'bin/**/*.*',
        'scripts/**/*.*',
        'tests/**/*.*',
      ],
      staticImport: true,
      tsconfigPath: './tsconfig.build.json',
    }),
  ],
}))
