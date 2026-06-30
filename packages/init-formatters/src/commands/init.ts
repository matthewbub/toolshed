import {access, writeFile as fsWriteFile} from "node:fs/promises";
import {dirname, isAbsolute, join, resolve} from "node:path";
import inquirer from "inquirer";
import {readPackageJson, writePackageJson} from "../lib/packageJson.js";
import {scriptsStep} from "../steps/scripts.js";
import {devDepsStep} from "../steps/devDeps.js";
import {prettierFieldStep} from "../steps/prettierField.js";
import {eslintConfigStep} from "../steps/eslintConfig.js";
import {prettierIgnoreStep} from "../steps/prettierIgnore.js";
import {PRESETS, type FileResult, type Preset, type RunContext, type Step} from "../steps/types.js";

// Ordered pipeline. Adding a future capability (tsconfig, CI workflow, .gitignore, …)
// is just a new module appended here — each step is self-contained and idempotent.
const STEPS: Step[] = [scriptsStep, devDepsStep, prettierFieldStep, eslintConfigStep, prettierIgnoreStep];

export interface InitOptions {
  /** Path to the target package.json (file or its directory). Defaults to ./package.json. */
  packageJsonPath?: string;
  preset?: Preset;
  prettierIgnore: boolean;
  yes: boolean;
  force: boolean;
}

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

/** Resolve the package.json path argument to an absolute file path. */
function resolvePackageJsonPath(input: string | undefined): string {
  const raw = input ?? "package.json";
  const abs = isAbsolute(raw) ? raw : resolve(process.cwd(), raw);
  // Allow passing a directory; assume package.json inside it.
  return abs.endsWith("package.json") ? abs : join(abs, "package.json");
}

export async function runInit(options: InitOptions): Promise<void> {
  const pkgPath = resolvePackageJsonPath(options.packageJsonPath);
  const targetDir = dirname(pkgPath);

  const pkg = await readPackageJson(pkgPath);

  // Resolve the preset: flag wins; otherwise prompt; in --yes mode it's required.
  let preset = options.preset;
  if (!preset) {
    if (options.yes) {
      throw new Error("--preset is required with --yes (one of: " + PRESETS.join(", ") + ")");
    }
    const answer = await inquirer.prompt<{preset: Preset}>([
      {
        type: "list",
        name: "preset",
        message: "Which ESLint preset?",
        choices: PRESETS,
        default: "base",
      },
    ]);
    preset = answer.preset;
  }

  const logs: string[] = [];
  const ctx: RunContext = {
    targetDir,
    pkg,
    preset,
    force: options.force,
    writePrettierIgnore: options.prettierIgnore,
    log: (message) => logs.push(message),
    writeFile: async (relPath, contents): Promise<FileResult> => {
      const dest = join(targetDir, relPath);
      if (await exists(dest)) {
        let overwrite = options.force;
        if (!overwrite && !options.yes) {
          const answer = await inquirer.prompt<{overwrite: boolean}>([
            {
              type: "confirm",
              name: "overwrite",
              message: `${relPath} already exists. Overwrite?`,
              default: false,
            },
          ]);
          overwrite = answer.overwrite;
        }
        if (!overwrite) {
          return "skipped";
        }
        await fsWriteFile(dest, contents, "utf8");
        return "overwritten";
      }
      await fsWriteFile(dest, contents, "utf8");
      return "created";
    },
  };

  for (const step of STEPS) {
    await step.run(ctx);
  }

  await writePackageJson(pkgPath, ctx.pkg);

  // Summary.
  console.log(`\nScaffolded ${pkgPath} (preset: ${preset})\n`);
  for (const line of logs) {
    console.log(`  • ${line}`);
  }
  console.log("\nNext: install the new devDependencies, e.g. `pnpm install` (or npm/yarn install).\n");
}
