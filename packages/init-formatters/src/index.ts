import {Command, Option} from "commander";
import {runInit} from "./commands/init.js";
import {CLI_VERSION} from "./lib/versions.js";
import {PRESETS, type Preset} from "./steps/types.js";

const program = new Command();

program
  .name("init-formatters")
  .description("Scaffold a repo onto the @matthewbub/toolshed ESLint + Prettier configs.")
  .version(CLI_VERSION)
  .argument("[packageJsonPath]", "path to the target package.json (or its directory)", "package.json")
  .addOption(new Option("--preset <preset>", "ESLint preset to wire up").choices([...PRESETS]))
  .option("--no-prettier-ignore", "do not write a .prettierignore")
  .option("-y, --yes", "non-interactive; requires --preset", false)
  .option("-f, --force", "overwrite existing config files", false)
  .action(
    async (packageJsonPath: string, opts: {preset?: Preset; prettierIgnore: boolean; yes: boolean; force: boolean}) => {
      await runInit({
        packageJsonPath,
        preset: opts.preset,
        prettierIgnore: opts.prettierIgnore,
        yes: opts.yes,
        force: opts.force,
      });
    },
  );

program.parseAsync().catch((err: unknown) => {
  console.error(`\nerror: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
