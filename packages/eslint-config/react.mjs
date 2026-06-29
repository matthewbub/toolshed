import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import {defineConfig} from "eslint/config";
import {base} from "./base.mjs";

export function react({ignores, files = ["**/*.{ts,tsx}"], tsconfigRootDir} = {}) {
  return defineConfig([
    ...base({
      ignores,
      files,
      tsconfigRootDir,
    }),
    {
      files,
      extends: [reactHooks.configs.flat["recommended-latest"]],
      languageOptions: {
        globals: globals.browser,
      },
    },
  ]);
}

export default react;
