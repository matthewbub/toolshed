# @matthewbub/init-formatters

## 0.2.0

### Minor Changes

- Add an `astro` ESLint preset (`@matthewbub/toolshed/eslint-config/astro`). It layers eslint-plugin-astro's `flat/recommended` (which wires up astro-eslint-parser for `.astro` files) on top of the `react` preset, so `.astro` components are linted alongside `.ts`/`.tsx` React islands, and re-asserts the house `globalRules` on `.astro` frontmatter. `init-formatters` now offers `astro` as a `--preset` choice.
- Add `@matthewbub/init-formatters`, a CLI that scaffolds a repo onto the toolshed ESLint + Prettier configs: it patches `package.json` (scripts, exact-pinned devDependencies, the `prettier` field) and writes an `eslint.config.mjs` for a chosen preset plus a `.prettierignore`, idempotently and without running an install. Run via `pnpm dlx @matthewbub/init-formatters --preset <preset>`.
