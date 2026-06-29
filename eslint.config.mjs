import {packageJson, pnpmCatalog} from "@matthewbub/toolshed/eslint-config/package-json";
import {globalRules} from "@matthewbub/toolshed/eslint-config/base";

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
