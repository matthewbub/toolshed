import storybookPlugin from "eslint-plugin-storybook";
import {defineConfig} from "eslint/config";
import {vite} from "./vite.mjs";

export function storybook(options = {}) {
  return defineConfig([...vite(options), ...storybookPlugin.configs["flat/recommended"]]);
}

export default storybook;
