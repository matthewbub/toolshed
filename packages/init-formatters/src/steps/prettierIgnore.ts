import type {Step} from "./types.js";

// Build & generated artifacts Prettier should never touch. Mirrors the toolshed
// repo's own .prettierignore.
const PRETTIER_IGNORE = `# Build & generated artifacts:
.turbo/
dist/
out/
coverage/
node_modules/
pnpm-lock.yaml
package-lock.json
yarn.lock
`;

/** Writes a .prettierignore unless the consumer opted out (--no-prettier-ignore). */
export const prettierIgnoreStep: Step = {
  name: "prettier-ignore",
  async run(ctx) {
    if (!ctx.writePrettierIgnore) {
      ctx.log(".prettierignore: skipped (opted out)");
      return;
    }
    const result = await ctx.writeFile(".prettierignore", PRETTIER_IGNORE);
    ctx.log(`.prettierignore: ${result}`);
  },
};
