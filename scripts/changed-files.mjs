import { spawnSync } from "node:child_process";

function runGit(args) {
  return spawnSync("git", args, {
    cwd: process.cwd(),
    encoding: "utf8",
  });
}

function splitFiles(value) {
  return value
    .split(",")
    .map((file) => file.trim())
    .filter(Boolean);
}

export function parseChangedFileArgs(argv) {
  const options = {
    base: undefined,
    files: [],
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--base") {
      options.base = argv[index + 1];
      index += 1;
      continue;
    }

    if (arg.startsWith("--base=")) {
      options.base = arg.slice("--base=".length);
      continue;
    }

    if (arg === "--files") {
      options.files.push(...splitFiles(argv[index + 1] ?? ""));
      index += 1;
      continue;
    }

    if (arg.startsWith("--files=")) {
      options.files.push(...splitFiles(arg.slice("--files=".length)));
      continue;
    }

    if (!arg.startsWith("--")) {
      options.files.push(arg);
    }
  }

  return options;
}

export function getChangedFiles({ base, files = [] } = {}) {
  if (files.length > 0) {
    return [...new Set(files.map((file) => file.replace(/^\.\//, "")))];
  }

  const insideGit = runGit(["rev-parse", "--is-inside-work-tree"]);

  if (insideGit.status !== 0 || insideGit.stdout.trim() !== "true") {
    return [];
  }

  const commands = [];

  if (base) {
    commands.push(["diff", "--name-only", `${base}...HEAD`]);
  }

  commands.push(
    ["diff", "--name-only"],
    ["diff", "--name-only", "--cached"],
    ["ls-files", "--others", "--exclude-standard"],
  );

  const changedFiles = commands.flatMap((args) => {
    const result = runGit(args);
    if (result.status !== 0) {
      return [];
    }

    return result.stdout.split("\n").filter(Boolean);
  });

  return [...new Set(changedFiles.map((file) => file.replace(/^\.\//, "")))];
}

