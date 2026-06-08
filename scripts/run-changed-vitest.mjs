import { spawnSync } from "node:child_process";
import { getChangedFiles, parseChangedFileArgs } from "./changed-files.mjs";

const testFilePattern = /(?:^|\/)[^/]+\.(?:test|spec)\.[cm]?[jt]sx?$/;
const sourceFilePattern = /\.(?:[cm]?[jt]sx?)$/;

const options = parseChangedFileArgs(process.argv.slice(2));
const changedFiles = getChangedFiles(options);

if (changedFiles.length === 0) {
  console.log("No changed files detected. Skipping Vitest.");
  console.log("Tip: pass files explicitly, e.g. npm run test:changed -- --files app/landing-content.ts");
  process.exit(0);
}

const changedTestFiles = changedFiles.filter((file) => testFilePattern.test(file));
const changedSourceFiles = changedFiles.filter(
  (file) =>
    sourceFilePattern.test(file) &&
    !testFilePattern.test(file) &&
    !file.endsWith(".d.ts") &&
    !file.startsWith("scripts/"),
);

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: process.cwd(),
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

if (changedTestFiles.length > 0) {
  console.log(`Running changed Vitest files: ${changedTestFiles.join(", ")}`);
  run("npx", ["vitest", "run", ...changedTestFiles]);
}

if (changedSourceFiles.length > 0) {
  console.log(`Running Vitest tests related to: ${changedSourceFiles.join(", ")}`);
  run("npx", ["vitest", "related", ...changedSourceFiles, "--run"]);
}

if (changedTestFiles.length === 0 && changedSourceFiles.length === 0) {
  console.log("No changed Vitest-relevant files detected. Skipping Vitest.");
}

