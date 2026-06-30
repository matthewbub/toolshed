import {readFile, writeFile} from "node:fs/promises";

export type PackageJson = Record<string, unknown> & {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  scripts?: Record<string, string>;
};

/** Read and parse a package.json, surfacing a clear error if it's missing or malformed. */
export async function readPackageJson(path: string): Promise<PackageJson> {
  let raw: string;
  try {
    raw = await readFile(path, "utf8");
  } catch {
    throw new Error(`No package.json found at ${path}`);
  }
  try {
    return JSON.parse(raw) as PackageJson;
  } catch {
    throw new Error(`package.json at ${path} is not valid JSON`);
  }
}

/** Write a package.json back as 2-space JSON with a trailing newline (matches npm/pnpm). */
export async function writePackageJson(path: string, pkg: PackageJson): Promise<void> {
  await writeFile(path, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");
}

/**
 * Merge entries into a named record on the package (e.g. `scripts`, `devDependencies`)
 * without clobbering values the consumer already set. Returns the keys that were added.
 */
export function mergeRecord(pkg: PackageJson, field: string, entries: Record<string, string>): string[] {
  const current = (pkg[field] as Record<string, string> | undefined) ?? {};
  const added: string[] = [];
  for (const [key, value] of Object.entries(entries)) {
    if (!(key in current)) {
      current[key] = value;
      added.push(key);
    }
  }
  // Keep dependency-like blocks sorted for stable, reviewable diffs.
  pkg[field] = Object.fromEntries(Object.entries(current).sort(([a], [b]) => a.localeCompare(b)));
  return added;
}
