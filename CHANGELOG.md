# Changelog

## 0.2.0

### ⚠ BREAKING CHANGE* Raised the workspace minimum to Node.js 22
* Node.js 22.13.0 or later is required by the root workspace.
* **conventional-release:** Migrated to ESM and Node.js 22
* **conventional-release:** Node.js 22.13.0 or later is required. Load the package and its CLI API with ES module imports or dynamic import().
* **conventional-changelog:** Migrated to ESM and Node.js 22
* **conventional-changelog:** Node.js 22.13.0 or later is required. Load the package with an ES module import or dynamic import().
* **conventional-bump:** Migrated to ESM and Node.js 22
* **conventional-bump:** Node.js 22.13.0 or later is required. Load the package with an ES module import or dynamic import().
* **conventional-git:** Migrated to ESM and Node.js 22
* **conventional-git:** Node.js 22.13.0 or later is required. Load the package with an ES module import or dynamic import().


### Bug Fixes

* **conventional-git:** Fixed declaration subpath exports ([cc06ea9](https://github.com/modulify/conventional/commit/cc06ea9916d81f92a419c174021b0efa9c5d5fd5))

## 0.1.3

### Features

* **conventional-release:** Added public CLI API ([01c6710](https://github.com/modulify/conventional/commit/01c671007bd57a41bb734247f1db67610ec93883))

## 0.1.2

### Bug Fixes

* **conventional-release:** Sync releases were expanded to selected packages ([dd61a82](https://github.com/modulify/conventional/commit/dd61a82335f174f26fff260dff2284385cfdc980))

## 0.1.1

### Bug Fixes

* **conventional-release:** Pre-major auto releases were preserved ([843ca01](https://github.com/modulify/conventional/commit/843ca01c48484c146f4786659a4410170751735c))

## 0.1.0

### Features

* Added client for conventional git ([93a7553](https://github.com/modulify/conventional/commit/93a75535617d4397d9eba70ede2a759611217268))
* **@modulify/conventional-git:** Added parameters to conventional client constructor ([faa9562](https://github.com/modulify/conventional/commit/faa95624ce2adcbaaa3c380c49e24a4449f57188))
* **@modulify/conventional-bump:** Added code of ReleaseAdvisor ([bb2687b](https://github.com/modulify/conventional/commit/bb2687b1b40ceae5784a98a45690767dd09dce7f))
* **@modulify/conventional-bump:** Fields in package.json + tests for RecommendationAdvisor ([5f1fcac](https://github.com/modulify/conventional/commit/5f1fcac38295659fe9e5fcf29314889a1609a615))
* **@modulify/conventional-changelog:** Added initial code ([1387f2a](https://github.com/modulify/conventional/commit/1387f2aabc6e8dd7453d146d2bba4538db4d0e5f))
* **@modulify/conventional-changelog:** Accounting reverts while generating changelog ([da27d72](https://github.com/modulify/conventional/commit/da27d724e59c98282b49a5c7e91d74cf263b5da2))
* **@modulify/conventional-git:** Added method 'url' to Client for repository URL extraction ([9a9c9ab](https://github.com/modulify/conventional/commit/9a9c9abde5b6a8b6c64f1b458ec94f7a2adc4d4b))
* **@modulify/conventional-git:** Parsing commit hash ([c6a0202](https://github.com/modulify/conventional/commit/c6a0202dba71fdf0f2eb6c80345e4b00ac3df411))
* **@modulify/conventional-changelog:** ChangelogWriter replaced with simple function, added basic renderer for changelog parts ([2184196](https://github.com/modulify/conventional/commit/218419601bb2b67e622199d2c844014675a60445))
* **@modulify/conventional-bump:** Added method for version generation to ReleaseAdvisor ([5b4b4a6](https://github.com/modulify/conventional/commit/5b4b4a6eb8bbe4ab0ec84eb8f8b813d54dd53d94))
* **conventional-changelog:** Render middleware usage was improved ([06a7119](https://github.com/modulify/conventional/commit/06a71196e7140ac9cc2bbe12d0d4c912a69daaea))
* **conventional-bump:** Advisory range options and fixture tests were added ([c04fa9f](https://github.com/modulify/conventional/commit/c04fa9f721dc77ee19dcf45782136b03c1e680f4))
* **conventional-changelog:** Remote URL parsing and link rendering tests were added ([2b74a37](https://github.com/modulify/conventional/commit/2b74a37fadc40b16323237dea740c9c2bf0efe85))
* **conventional-release:** Release orchestration package was added ([d8ac691](https://github.com/modulify/conventional/commit/d8ac6919ca8152ec15541b3cd5f5eeb82dff8f09))
* **conventional-git:** Traversal changeset API was introduced ([7082647](https://github.com/modulify/conventional/commit/70826476dcabdb0ebe91c03f8c5a563135c519c8))

### Bug Fixes

* **@modulify/conventional-bump:** Accounting reverts ([d13e7e8](https://github.com/modulify/conventional/commit/d13e7e89001866333f0dc93e2b1a15500ebc64d3))
* **conventional-changelog:** Template path handling was corrected ([ccad348](https://github.com/modulify/conventional/commit/ccad3485dd47a152d11dbb412e2973cd6521f88b))
* **conventional-bump:** Revert matching was aligned with commit hashes ([330f3dc](https://github.com/modulify/conventional/commit/330f3dc2c35d0654ea7d8a0424255de3b62b9508))
* **conventional-changelog:** Revert filtering was aligned with commit hashes ([1d5492e](https://github.com/modulify/conventional/commit/1d5492eb67306e1a9b069e167a83a07dc6d0b2ed))
* Security fixes were applied to transitive dependencies ([1502122](https://github.com/modulify/conventional/commit/1502122a91c52e1fa35649b2dc7b6cd32336938e))
* **conventional-release:** Release scope was aligned with commit history ([baa533e](https://github.com/modulify/conventional/commit/baa533e1a201b64baa5f35b770e083d2e4792035))

