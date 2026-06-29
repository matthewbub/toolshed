/**
 * Shared Prettier configuration for the toolshed monorepo.
 *
 * Single source of truth — every consumer references this via the `prettier`
 * field in its package.json. To change formatting repo-wide, edit it here.
 *
 * @type {import("prettier").Config}
 */
export default {
  quoteProps: "consistent",
  bracketSpacing: false,
  objectWrap: "preserve",
  printWidth: 120,
};
