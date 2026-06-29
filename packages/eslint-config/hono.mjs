import globals from "globals";
import {defineConfig} from "eslint/config";
import {base} from "./base.mjs";

export function hono({ignores, files = ["**/*.ts"], tsconfigRootDir} = {}) {
  return defineConfig([
    ...base({
      ignores,
      files,
      tsconfigRootDir,
    }),
    {
      files,
      languageOptions: {
        globals: {
          ...globals.serviceworker,
          ...globals.node,
        },
      },
    },
  ]);
}

export default hono;
