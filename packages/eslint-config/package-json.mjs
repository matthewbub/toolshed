import json from "@eslint/json";
import * as yamlParser from "yaml-eslint-parser";
import {defineConfig} from "eslint/config";
import localPlugin from "./plugin/index.mjs";

export function packageJson({files = ["**/package.json"], ignores = []} = {}) {
  return defineConfig([
    {
      files,
      ignores: ["**/node_modules/**", ...ignores],
      language: "json/json",
      plugins: {
        json,
        local: localPlugin,
      },
      rules: {
        "local/exact-dependency-versions": "error",
      },
    },
  ]);
}

export function pnpmCatalog({files = ["pnpm-workspace.yaml"]} = {}) {
  return defineConfig([
    {
      files,
      languageOptions: {
        parser: yamlParser,
      },
      plugins: {
        local: localPlugin,
      },
      rules: {
        "local/exact-catalog-versions": "error",
      },
    },
  ]);
}

export default packageJson;
