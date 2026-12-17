# @kikiutils/nuxt

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Node.js][node-src]][node-href]
[![codecov][codecov-src]][codecov-href]
[![License][license-src]][license-href]
[![Nuxt][nuxt-src]][nuxt-href]

Nuxt 4 module that applies opinionated Nuxt config presets and base styles, installs common modules (UnoCSS, Robots, Element Plus, and more) with preset options, and auto-imports `@kikiutils/shared` utilities. ESM only.

- [✨ Release Notes](./CHANGELOG.md)

## Installation

```bash
pnpm add @kikiutils/nuxt
```

<!-- Drop this section if the package has no optional peer dependencies. -->
## Optional Peer Dependencies

Each package is only needed while its option is enabled. Options marked as on by default need the package installed, or set to `false`.

| Package | Enables |
| --- | --- |
| `@kikiutils/shared` | `autoImportUtils['@kikiutils/shared']` (on by default); the date helpers also need `date-fns` |
| `@element-plus/nuxt` | `enabledModules.elementPlus` |
| `@nuxt/icon` | `enabledModules.icon` |
| `@nuxtjs/color-mode` | `enabledModules.colorMode` |
| `@nuxtjs/robots`, `nuxt-site-config` | `enabledModules.robots` (on by default). Skipped when `@nuxtjs/seo` is registered with Nuxt. |
| `@unocss/nuxt` | `enabledModules.unoCss` (on by default) |
| `nuxt-security` | `enabledModules.security` |
| `unplugin-fonts` | `enabledModules.unpluginFonts` (on by default) |

## Usage

```ts
// nuxt.config.ts
export default defineNuxtConfig({
    kikiutilsNuxt: {},
    modules: ['@kikiutils/nuxt'],
});
```

## License

[MIT License](./LICENSE)

<!-- Badges -->
[npm-version-href]: https://npmjs.com/package/@kikiutils/nuxt
[npm-version-src]: https://img.shields.io/npm/v/@kikiutils/nuxt/latest.svg?colorA=18181b&colorB=28cf8d&style=flat

[npm-downloads-href]: https://npmjs.com/package/@kikiutils/nuxt
[npm-downloads-src]: https://img.shields.io/npm/dm/@kikiutils/nuxt.svg?colorA=18181b&colorB=28cf8d&style=flat

[node-href]: ./package.json
[node-src]: https://img.shields.io/node/v/@kikiutils/nuxt?colorA=18181b&colorB=28cf8d&style=flat

[codecov-href]: https://codecov.io/gh/kikiutils/nuxt
[codecov-src]: https://codecov.io/gh/kikiutils/nuxt/graph/badge.svg

[license-href]: https://github.com/kikiutils/nuxt/blob/main/LICENSE
[license-src]: https://img.shields.io/github/license/kikiutils/nuxt?colorA=18181b&colorB=28cf8d&style=flat

[nuxt-href]: https://nuxt.com
[nuxt-src]: https://img.shields.io/badge/Nuxt-020420?logo=nuxt
