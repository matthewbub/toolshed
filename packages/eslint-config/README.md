# @matthewbub/eslint-config

Shared [flat-config](https://eslint.org/docs/latest/use/configure/configuration-files) ESLint presets, plus exact-version governance for `package.json` and the pnpm `catalog:`.

## Install

```sh
npm install --save-dev @matthewbub/eslint-config eslint
```

## Presets

Each preset is a factory you spread into your flat config. Pass `tsconfigRootDir: import.meta.dirname` when you want type-aware parsing rooted at the config file.

| Export                                         | Use for                                                            |
| ---------------------------------------------- | ------------------------------------------------------------------ |
| `base` (`/base`)                               | Any TS project — JS + typescript-eslint recommended + house style. |
| `react` (`/react`)                             | React libraries — `base` + react-hooks.                            |
| `vite` (`/vite`)                               | Vite + React apps — `react` + react-refresh (Fast Refresh).        |
| `next` (`/next`)                               | Next.js apps — core-web-vitals + typescript, Prettier-deferred.    |
| `hono` (`/hono`)                               | Hono / Cloudflare Worker source — `base` + worker globals.         |
| `storybook` (`/storybook`)                     | `vite` + eslint-plugin-storybook.                                  |
| `packageJson`, `pnpmCatalog` (`/package-json`) | Exact-version governance (see below).                              |

### Example: a Vite app

```js
// eslint.config.mjs
import {vite} from "@matthewbub/eslint-config/vite";

export default vite({tsconfigRootDir: import.meta.dirname});
```

### Example: repo-root version governance

Enforces exact versions (no `^`/`~`/ranges) across every `package.json` and the `pnpm-workspace.yaml` catalog(s):

```js
// eslint.config.mjs
import {packageJson, pnpmCatalog} from "@matthewbub/eslint-config/package-json";

export default [...packageJson(), ...pnpmCatalog()];
```

## Custom rules

The bundled `local/` plugin (also exported as `localPlugin`) ships two rules, both wired up by the governance presets above:

- `local/exact-dependency-versions` — every specifier in `package.json` dependency blocks must be an exact pin (or a `workspace:`/`catalog:`/`link:`/`file:` protocol).
- `local/exact-catalog-versions` — every entry under the pnpm `catalog:` / `catalogs:` maps must be an exact version.
