import type {Step} from "./types.js";

const PRETTIER_CONFIG = "@matthewbub/toolshed/prettier-config";

/**
 * Points the consumer's `prettier` field at the shared toolshed config. If they
 * already have a `prettier` field (string or inline object), it's left untouched
 * so we never clobber custom formatting.
 */
export const prettierFieldStep: Step = {
  name: "prettier-field",
  async run(ctx) {
    if ("prettier" in ctx.pkg && ctx.pkg.prettier !== undefined) {
      ctx.log(`package.json: "prettier" field already set, left as-is`);
      return;
    }
    ctx.pkg.prettier = PRETTIER_CONFIG;
    ctx.log(`package.json: set "prettier" to "${PRETTIER_CONFIG}"`);
  },
};
