import {packageJson, pnpmCatalog} from "@matthewbub/eslint-config/package-json";
import {globalRules} from "@matthewbub/eslint-config/base";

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
];
