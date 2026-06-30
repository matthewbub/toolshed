import {mergeRecord} from "../lib/packageJson.js";
import type {Step} from "./types.js";

const SCRIPTS: Record<string, string> = {
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
};

/** Adds the standard lint/format scripts, leaving any the consumer already defined. */
export const scriptsStep: Step = {
  name: "scripts",
  async run(ctx) {
    const added = mergeRecord(ctx.pkg, "scripts", SCRIPTS);
    if (added.length > 0) {
      ctx.log(`package.json: added scripts ${added.join(", ")}`);
    } else {
      ctx.log("package.json: scripts already present, left as-is");
    }
  },
};
