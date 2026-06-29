import reactRefresh from "eslint-plugin-react-refresh";
import {defineConfig} from "eslint/config";
import {react} from "./react.mjs";

export function vite({ignores, files = ["**/*.{ts,tsx}"], tsconfigRootDir} = {}) {
  return defineConfig([
    ...react({
      ignores,
      files,
      tsconfigRootDir,
    }),
    {
      files,
      extends: [reactRefresh.configs.vite],
      rules: {
        "react-refresh/only-export-components": "warn",
      },
    },
  ]);
}

export default vite;
