import {packageJson, pnpmCatalog} from "@matthewbub/toolshed/eslint-config/package-json";
import {base, globalRules} from "@matthewbub/toolshed/eslint-config/base";

export default [
  {
    ignores: ["**/dist/**", "**/out/**", "**/storybook-static/**"],
  },
  ...packageJson(),
  ...pnpmCatalog(),
  {
    files: ["**/*.mjs"],
    rules: globalRules,
  },
  ...base({
    files: ["packages/init-formatters/src/**/*.{ts,tsx}", "packages/init-formatters/tsup.config.ts"],
    tsconfigRootDir: import.meta.dirname,
  }),
];
