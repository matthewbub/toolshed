import {mergeRecord} from "../lib/packageJson.js";
import {ESLINT_VERSION, PRETTIER_VERSION, TOOLSHED_VERSION} from "../lib/versions.js";
import type {Step} from "./types.js";

/**
 * Adds the devDependencies needed to consume the toolshed configs, as exact pins
 * sourced from the toolshed's own published version + catalog (see lib/versions).
 * eslint/prettier are optional peers of @matthewbub/toolshed, so the consumer needs
 * them directly. Does not run an install — the summary reminds the user to.
 */
export const devDepsStep: Step = {
  name: "devDependencies",
  async run(ctx) {
    const added = mergeRecord(ctx.pkg, "devDependencies", {
      "@matthewbub/toolshed": TOOLSHED_VERSION,
      "eslint": ESLINT_VERSION,
      "prettier": PRETTIER_VERSION,
    });
    if (added.length > 0) {
      ctx.log(`package.json: added devDependencies ${added.join(", ")}`);
    } else {
      ctx.log("package.json: devDependencies already present, left as-is");
    }
  },
};
