import type {PackageJson} from "../lib/packageJson.js";

export const PRESETS = ["base", "react", "vite", "astro", "next", "hono", "storybook"] as const;
export type Preset = (typeof PRESETS)[number];

/** Outcome of a single file write, used to build the end-of-run summary. */
export type FileResult = "created" | "overwritten" | "skipped";

export interface RunContext {
  /** Absolute directory containing the target package.json — where config files land. */
  targetDir: string;
  /** In-memory package.json; steps mutate it, the command writes it once at the end. */
  pkg: PackageJson;
  preset: Preset;
  /** Overwrite existing config files instead of skipping them. */
  force: boolean;
  /** Whether the consumer opted out of writing a .prettierignore. */
  writePrettierIgnore: boolean;
  /** Record a human-readable change for the final summary. */
  log(message: string): void;
  /**
   * Write a file relative to `targetDir`, honoring `force`. Existing files are left
   * untouched unless `force` is set. Returns what happened so the step can log it.
   */
  writeFile(relPath: string, contents: string): Promise<FileResult>;
}

export interface Step {
  name: string;
  run(ctx: RunContext): Promise<void>;
}
