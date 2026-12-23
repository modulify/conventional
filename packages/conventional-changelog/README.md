# @modulify/conventional-changelog

Generate a changelog from your git history using conventional commits.
Groups entries by sections you define and skips commits reverted later.
Customizable with Nunjucks templates.

[![npm version](https://img.shields.io/npm/v/%40modulify%2Fconventional-changelog?label=npm)](https://www.npmjs.com/package/@modulify/conventional-changelog)
[![codecov](https://codecov.io/gh/modulify/conventional/branch/main/graph/badge.svg?flag=conventional-changelog)](https://codecov.io/gh/modulify/conventional?flags[0]=conventional-changelog)
[![Node.js 22.13.0+](https://img.shields.io/badge/Node.js-22.13.0%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/en/download)
[![ESM only](https://img.shields.io/badge/Modules-ESM%20only-3178c6)](https://nodejs.org/api/esm.html)

[🌐 Translations](https://github.com/modulify/conventional/blob/main/packages/conventional-changelog/docs/INDEX.md)

- Repository: https://github.com/modulify/conventional
- Spec: https://www.conventionalcommits.org/en/v1.0.0/

## Installation

Requires Node.js 22.13.0 or later. The package is distributed as ESM only.

- npm: `npm i @modulify/conventional-changelog`
- yarn: `yarn add @modulify/conventional-changelog`
- pnpm: `pnpm add @modulify/conventional-changelog`

## Quick start

```ts
import { createWrite } from '@modulify/conventional-changelog'

const write = createWrite({
  types: [
    { type: 'feat', section: 'Features' },
    { type: 'fix', section: 'Bug Fixes' },
  ],
})

const content = await write('1.0.0')
console.log(content)
```

You can also write directly to a file, and it will prepend with a header:

```ts
const write = createWrite({
  file: 'CHANGELOG.md',
  header: '# My Changelog',
})

await write('1.1.0')
```

## Public API

### createWrite

Factory function that creates a changelog writer.

```ts
createWrite(options?: ChangelogOptions): (version?: string) => Promise<string>
```

#### ChangelogOptions

- `cwd?: string` — Working directory for git commands.
- `git?: Client` — Custom `@modulify/conventional-git` client.
- `types?: CommitType[]` — Custom type-to-section mapping.
- `header?: string` — Static header for the changelog file (default: `# Changelog`).
- `context?: RenderContext` — Additional context for the template (host, owner, repository, etc).
- `render?: RenderFunction` — Custom render function.
- `file?: string` — Optional file path to write/prepend the changelog to.
- `output?: Writable` — Optional Node.js Writable stream to write the changelog to.

### createRender

Creates a render function based on Nunjucks templates.

```ts
createRender(templatesPaths?: string | string[]): RenderFunction
```

You can provide custom paths to your own `.njk` templates to override the default ones (`changelog.md.njk`, `commit.md.njk`, `header.md.njk`, `section.md.njk`).

Middleware-style wrapper example:

```ts
import { createRender, createWrite } from '@modulify/conventional-changelog'

const base = createRender()

const write = createWrite({
  render: ({ version = '0.0.0', sections = [], highlights = [] }) => {
    const header = `<!-- generated -->\n## ${version}`
    const body = sections.map((section) => base.section(section)).join('\n\n')
    const notes = highlights.length
      ? '\n\n' + base({ version, sections: [], highlights })
      : ''

    return `${header}\n\n${body}${notes}`.trim()
  },
})
```

### createEnvironment

Creates a Nunjucks environment with pre-configured filters (`forge`, `shorten`).

Behavior highlights:

- Groups commits into sections according to `types`.
- Skips commits that were later reverted; revert-of-revert chains are handled.
- Automatically detects repository URL from git remote to generate links for commits and issues (supports GitHub).
- When `file` is provided, it prepends the new version to the existing file content, keeping the header at the top.
