import {
  defineConfig,
  mergeConfig,
} from 'vite'

import {
  join,
  resolve,
} from 'node:path'

import dts from 'unplugin-dts/vite'

import common from './vite.config.common.ts'

import manifest from './package.json' with { type: 'json' }

const { dependencies, name, peerDependencies } = manifest

export default mergeConfig(common, defineConfig({
  build: {
    lib: {
      name,
      formats: ['es'],
      entry: {
        'index': resolve(import.meta.dirname, './src/index.ts'),
      },
      fileName: (_format, name) => `${name}.mjs`,
    },
    minify: false,
    rolldownOptions: {
      external: [
        /node:[a-zA-Z]*/,
        ...Object.keys(dependencies),
        ...Object.keys(peerDependencies),
      ],
      output: {
        exports: 'named',
        dir: join(import.meta.dirname, '/dist'),
      },
    },
  },

  plugins: [
    dts({
      entryRoot: 'src',
      exclude: [
        'scripts/**/*.*',
        'tests/**/*.*',
      ],
      staticImport: true,
      tsconfigPath: './tsconfig.build.json',
    }),
  ],
}))
