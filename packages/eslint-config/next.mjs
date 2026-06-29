import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import storybookPlugin from "eslint-plugin-storybook";
import {defineConfig, globalIgnores} from "eslint/config";
import {globalRules} from "./base.mjs";

// Default ignores for a Next.js app (mirrors eslint-config-next's own defaults,
// which `globalIgnores` here re-asserts so they survive our extra entries).
const NEXT_IGNORES = [".next/**", "out/**", "build/**", "next-env.d.ts", "external/**"];

/**
 * Next.js preset: core-web-vitals + typescript configs, with eslint-config-prettier
 * to defer formatting to Prettier. `globalRules` is re-asserted AFTER prettier,
 * since eslint-config-prettier disables those rules and they are global — enforced
 * here as everywhere else.
 *
 * @param {object} [options]
 * @param {boolean} [options.storybook] append eslint-plugin-storybook flat/recommended
 * @param {string[]} [options.ignores] extra ignore globs
 * @param {string} [options.tsconfigRootDir] usually `import.meta.dirname`
 */
export function next({storybook = false, ignores = [], tsconfigRootDir} = {}) {
  return defineConfig([
    ...nextVitals,
    ...nextTs,
    {
      ...(tsconfigRootDir
        ? {
            languageOptions: {
              parserOptions: {
                tsconfigRootDir,
              },
            },
          }
        : {}),
      rules: {
        "react/no-unescaped-entities": "off",
      },
    },
    prettier,
    {
      rules: globalRules,
    },
    globalIgnores([...NEXT_IGNORES, ...(storybook ? ["storybook-static/**"] : []), ...ignores]),
    ...(storybook ? storybookPlugin.configs["flat/recommended"] : []),
  ]);
}

export default next;
