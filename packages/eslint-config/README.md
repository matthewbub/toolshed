# @matthewbub/toolshed/eslint-config

Shared [flat-config](https://eslint.org/docs/latest/use/configure/configuration-files) ESLint presets, plus exact-version governance for `package.json` and the pnpm `catalog:`. Shipped as part of [`@matthewbub/toolshed`](../../README.md).

## Install

```sh
npm install --save-dev @matthewbub/toolshed eslint
```

## Presets

Each preset is a factory you spread into your flat config. Pass `tsconfigRootDir: import.meta.dirname` when you want type-aware parsing rooted at the config file.

| Export                                                       | Use for                                                            |
| ------------------------------------------------------------ | ------------------------------------------------------------------ |
| `base` (`/eslint-config/base`)                               | Any TS project — JS + typescript-eslint recommended + house style. |
| `react` (`/eslint-config/react`)                             | React libraries — `base` + react-hooks.                            |
| `vite` (`/eslint-config/vite`)                               | Vite + React apps — `react` + react-refresh (Fast Refresh).        |
| `astro` (`/eslint-config/astro`)                             | Astro + React apps — `react` islands + eslint-plugin-astro.        |
| `next` (`/eslint-config/next`)                               | Next.js apps — core-web-vitals + typescript, Prettier-deferred.    |
| `hono` (`/eslint-config/hono`)                               | Hono / Cloudflare Worker source — `base` + worker globals.         |
| `storybook` (`/eslint-config/storybook`)                     | `vite` + eslint-plugin-storybook.                                  |
| `packageJson`, `pnpmCatalog` (`/eslint-config/package-json`) | Exact-version governance (see below).                              |

The presets are also re-exported as named members of `@matthewbub/toolshed/eslint-config` (except `next`, which loads the `next` package eagerly — import it from `@matthewbub/toolshed/eslint-config/next`).

### Example: a Vite app

```js
// eslint.config.mjs
import {vite} from "@matthewbub/toolshed/eslint-config/vite";

export default vite({tsconfigRootDir: import.meta.dirname});
```

### Example: an Astro app

Lints `.astro` components (via eslint-plugin-astro) alongside `.ts`/`.tsx` React islands:

```js
// eslint.config.mjs
import {astro} from "@matthewbub/toolshed/eslint-config/astro";

export default astro({tsconfigRootDir: import.meta.dirname});
```

### Example: repo-root version governance

Enforces exact versions (no `^`/`~`/ranges) across every `package.json` and the `pnpm-workspace.yaml` catalog(s):

```js
// eslint.config.mjs
import {packageJson, pnpmCatalog} from "@matthewbub/toolshed/eslint-config/package-json";

export default [...packageJson(), ...pnpmCatalog()];
```

## Custom rules

The bundled `local/` plugin (also exported as `localPlugin`) ships two rules, both wired up by the governance presets above:

- `local/exact-dependency-versions` — every specifier in `package.json` dependency blocks must be an exact pin (or a `workspace:`/`catalog:`/`link:`/`file:` protocol).
- `local/exact-catalog-versions` — every entry under the pnpm `catalog:` / `catalogs:` maps must be an exact version.
