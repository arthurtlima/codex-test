import { spawnSync } from "node:child_process";
import { getChangedFiles, parseChangedFileArgs } from "./changed-files.mjs";

const options = parseChangedFileArgs(process.argv.slice(2));
const changedFiles = getChangedFiles(options);
const headed = process.argv.includes("--headed") || process.env.PLAYWRIGHT_HEADED === "1";

const playwrightTestPattern = /(?:^|\/)[^/]+\.(?:e2e|pw|playwright|spec)\.[cm]?[jt]s$/;
const uiFilePattern =
  /^(app\/|components\/|public\/|styles\/|next\.config\.|package(?:-lock)?\.json|scripts\/validate-ui-brave\.mjs)/;

if (changedFiles.length === 0) {
  console.log("No changed files detected. Skipping Playwright.");
  console.log("Tip: pass files explicitly, e.g. npm run test:ui:changed -- --files app/page.tsx");
  process.exit(0);
}

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: process.cwd(),
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

const changedPlaywrightTests = changedFiles.filter((file) => playwrightTestPattern.test(file));
const changedUiFiles = changedFiles.filter((file) => uiFilePattern.test(file));

if (changedPlaywrightTests.length > 0) {
  const headedArgs = headed ? ["--headed"] : [];
  console.log(`Running changed Playwright test files: ${changedPlaywrightTests.join(", ")}`);
  run("npx", ["playwright", "test", ...changedPlaywrightTests, ...headedArgs]);
}

if (changedUiFiles.length > 0) {
  console.log(`Running Brave UI validation for changed UI files: ${changedUiFiles.join(", ")}`);
  run("node", ["scripts/validate-ui-brave.mjs", ...(headed ? ["--headed"] : [])]);
}

if (changedPlaywrightTests.length === 0 && changedUiFiles.length === 0) {
  console.log("No changed Playwright/UI-relevant files detected. Skipping Playwright.");
}

