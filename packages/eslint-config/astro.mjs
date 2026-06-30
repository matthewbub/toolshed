import astroPlugin from "eslint-plugin-astro";
import {defineConfig} from "eslint/config";
import {globalRules} from "./base.mjs";
import {react} from "./react.mjs";

/**
 * Astro preset: `react` (for `.ts`/`.tsx` islands — react-hooks + browser globals)
 * plus eslint-plugin-astro's flat/recommended for `.astro` files, which wires up
 * astro-eslint-parser. `globalRules` is re-asserted on `.astro` files so house
 * style applies to component frontmatter as it does everywhere else.
 *
 * @param {object} [options]
 * @param {string[]} [options.ignores] extra ignore globs
 * @param {string[]} [options.files] override the island file globs (default `.ts`/`.tsx`)
 * @param {string} [options.tsconfigRootDir] usually `import.meta.dirname`
 */
export function astro({ignores, files = ["**/*.{ts,tsx}"], tsconfigRootDir} = {}) {
  return defineConfig([
    ...react({
      ignores,
      files,
      tsconfigRootDir,
    }),
    ...astroPlugin.configs["flat/recommended"],
    {
      files: ["**/*.astro"],
      rules: globalRules,
    },
  ]);
}

export default astro;
