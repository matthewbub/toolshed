// These are replaced at build time by tsup `define` (see tsup.config.ts), sourced
// from the repo's own package.json version and pnpm-workspace.yaml catalog so the
// pins this CLI writes always match what `@matthewbub/toolshed` ships with.
declare const __TOOLSHED_VERSION__: string;
declare const __ESLINT_VERSION__: string;
declare const __PRETTIER_VERSION__: string;
declare const __CLI_VERSION__: string;

export const TOOLSHED_VERSION = __TOOLSHED_VERSION__;
export const ESLINT_VERSION = __ESLINT_VERSION__;
export const PRETTIER_VERSION = __PRETTIER_VERSION__;
export const CLI_VERSION = __CLI_VERSION__;
