import js from "@eslint/js";
import tseslint from "typescript-eslint";
import {defineConfig, globalIgnores} from "eslint/config";

const DEFAULT_IGNORES = ["dist/**", "out/**", "node_modules/**", "storybook-static/**"];

export const globalRules = {
  "curly": ["error", "all"],
  "no-trailing-spaces": "error",
  "object-curly-newline": [
    "error",
    {
      ObjectExpression: {
        multiline: true,
        minProperties: 1,
      },
    },
  ],
  "object-property-newline": [
    "error",
    {
      allowAllPropertiesOnSameLine: false,
    },
  ],
};

export function base({ignores = [], files = ["**/*.{ts,tsx}"], tsconfigRootDir} = {}) {
  return defineConfig([
    globalIgnores([...DEFAULT_IGNORES, ...ignores]),
    {
      files,
      extends: [js.configs.recommended, tseslint.configs.recommended],
      languageOptions: tsconfigRootDir
        ? {
            parserOptions: {
              tsconfigRootDir,
            },
          }
        : {},
      rules: globalRules,
    },
  ]);
}

export default base;
