# @matthewbub/toolshed

## 0.2.0

### Minor Changes

- Add an `astro` ESLint preset (`@matthewbub/toolshed/eslint-config/astro`). It layers eslint-plugin-astro's `flat/recommended` (which wires up astro-eslint-parser for `.astro` files) on top of the `react` preset, so `.astro` components are linted alongside `.ts`/`.tsx` React islands, and re-asserts the house `globalRules` on `.astro` frontmatter. `init-formatters` now offers `astro` as a `--preset` choice.
- db92c4c: Consolidate the ESLint presets and Prettier config into a single `@matthewbub/toolshed` package, exposed via subpath exports (`@matthewbub/toolshed/eslint-config`, `@matthewbub/toolshed/eslint-config/<preset>`, `@matthewbub/toolshed/prettier-config`).
