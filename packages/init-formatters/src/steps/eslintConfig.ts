import type {Preset, Step} from "./types.js";

/**
 * Builds the eslint.config.mjs body for a preset. Every toolshed preset is a factory
 * with a named export of the same name (`base`, `react`, `vite`, `astro`, `next`,
 * `hono`, `storybook`), reachable at `@matthewbub/toolshed/eslint-config/<preset>`. `next` is
 * only available at its own subpath (it loads `next` eagerly), which this path covers.
 */
function eslintConfig(preset: Preset): string {
  return [
    `import {${preset}} from "@matthewbub/toolshed/eslint-config/${preset}";`,
    "",
    `export default ${preset}({tsconfigRootDir: import.meta.dirname});`,
    "",
  ].join("\n");
}

/** Writes eslint.config.mjs wiring the chosen preset (skipped if present unless --force). */
export const eslintConfigStep: Step = {
  name: "eslint-config",
  async run(ctx) {
    const result = await ctx.writeFile("eslint.config.mjs", eslintConfig(ctx.preset));
    ctx.log(`eslint.config.mjs: ${result} (preset: ${ctx.preset})`);
  },
};
