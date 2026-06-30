export {base, globalRules} from "./base.mjs";
export {react} from "./react.mjs";
export {vite} from "./vite.mjs";
export {astro} from "./astro.mjs";
export {storybook} from "./storybook.mjs";
export {hono} from "./hono.mjs";
export {packageJson, pnpmCatalog} from "./package-json.mjs";
export {default as localPlugin} from "./plugin/index.mjs";

// `next` is not re-exported: eslint-config-next loads the `next` package eagerly,
// which breaks non-Next consumers. Import from "@matthewbub/toolshed/eslint-config/next".
