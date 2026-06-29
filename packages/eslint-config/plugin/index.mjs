import exactDependencyVersions from "./rules/exact-dependency-versions.mjs";
import exactCatalogVersions from "./rules/exact-catalog-versions.mjs";

export default {
  meta: {
    name: "@matthewbub/eslint-config/plugin",
  },
  rules: {
    "exact-dependency-versions": exactDependencyVersions,
    "exact-catalog-versions": exactCatalogVersions,
  },
};
