import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {defineConfig} from "tsup";

// Resolve the repo's own sources of truth so the version pins the CLI writes
// into a consumer's package.json can never silently drift from what we publish.
const repoRoot = fileURLToPath(new URL("../../", import.meta.url));

const rootPkg = JSON.parse(readFileSync(`${repoRoot}package.json`, "utf8")) as {version: string};

const cliPkg = JSON.parse(readFileSync(fileURLToPath(new URL("./package.json", import.meta.url)), "utf8")) as {
  version: string;
};

const workspaceYaml = readFileSync(`${repoRoot}pnpm-workspace.yaml`, "utf8");

/** Pull a single `name: version` entry out of the pnpm-workspace `catalog:` block. */
function catalogVersion(name: string): string {
  const match = workspaceYaml.match(new RegExp(`^\\s+["']?${name}["']?:\\s*(\\S+)\\s*$`, "m"));
  if (!match?.[1]) {
    throw new Error(`Could not find "${name}" in the pnpm-workspace.yaml catalog`);
  }
  return match[1].replace(/["']/g, "");
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node20",
  outExtension: () => ({
    js: ".mjs",
  }),
  // A shebang turns the bundle into a directly-runnable bin. `splitting: false`
  // keeps it a single chunk so the banner is never injected into a sub-chunk.
  // The createRequire shim gives esbuild's `__require` a real `require` to delegate
  // to, so bundled CJS deps (inquirer → mute-stream) can `require("stream")` at
  // runtime instead of throwing "Dynamic require ... is not supported" under ESM.
  banner: {
    js: '#!/usr/bin/env node\nimport {createRequire as __cr} from "node:module";\nconst require = __cr(import.meta.url);',
  },
  splitting: false,
  clean: true,
  minify: false,
  define: {
    __TOOLSHED_VERSION__: JSON.stringify(rootPkg.version),
    __ESLINT_VERSION__: JSON.stringify(catalogVersion("eslint")),
    __PRETTIER_VERSION__: JSON.stringify(catalogVersion("prettier")),
    __CLI_VERSION__: JSON.stringify(cliPkg.version),
  },
});
