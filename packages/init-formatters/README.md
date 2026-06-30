# @matthewbub/init-formatters

Scaffold a repo onto the [`@matthewbub/toolshed`](../../README.md) ESLint + Prettier configs. It patches your `package.json` and drops the config files needed to consume the toolshed presets — predictably and idempotently. It does **not** run an install.

## Run it

```sh
pnpm dlx @matthewbub/init-formatters --preset vite
# or: npx @matthewbub/init-formatters --preset vite
```

By default it targets `./package.json`. Pass a path (file or directory) to target another:

```sh
pnpm dlx @matthewbub/init-formatters ./apps/web/package.json --preset next
```

> [!NOTE]
> The bare `npm init @matthewbub/…` / `pnpm create @matthewbub/…` shorthand resolves to a `create-`-prefixed package name, so use the `dlx`/`npx` form above.

## Options

```
init-formatters [options] [packageJsonPath]

  packageJsonPath       target package.json, or a directory containing one (default: package.json)
  --preset <preset>     ESLint preset: base | react | vite | astro | next | hono | storybook (prompted if omitted)
  --no-prettier-ignore  do not write a .prettierignore
  -y, --yes             non-interactive; requires --preset
  -f, --force           overwrite existing config files
  -V, --version         print version
  -h, --help            print help
```

When `--preset` is omitted (and not `--yes`), you're prompted to pick one. When a config file already exists, you're asked before overwriting unless `--force` (or skipped under `--yes`).

## What it does

- **`package.json` scripts** — adds `lint`, `lint:fix`, `format`, `format:check` (existing scripts are left as-is).
- **`package.json` devDependencies** — adds `@matthewbub/toolshed`, `eslint`, `prettier` as exact pins matching the toolshed version + catalog this CLI was built against.
- **`package.json` `"prettier"`** — set to `@matthewbub/toolshed/prettier-config` (left as-is if already present).
- **`eslint.config.mjs`** — wires the chosen preset, e.g.:

  ```js
  import {vite} from "@matthewbub/toolshed/eslint-config/vite";

  export default vite({tsconfigRootDir: import.meta.dirname});
  ```

- **`.prettierignore`** — common build/generated globs (skip with `--no-prettier-ignore`).

Re-running is safe: existing scripts, dependencies, and the `prettier` field are never clobbered, and existing config files are skipped unless `--force`.

Afterward, install the new devDependencies (`pnpm install`, or npm/yarn).

## Extending

Each capability is a self-contained, idempotent `Step` (`src/steps/*`) listed in `src/commands/init.ts`. Adding a new one (a `tsconfig.json`, a CI workflow, a `.gitignore`) is a new module appended to that list.
