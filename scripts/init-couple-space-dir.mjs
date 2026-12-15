import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const coupleSpaceHome = process.env.COUPLE_SPACE_HOME
  ? path.resolve(rootDir, process.env.COUPLE_SPACE_HOME)
  : path.join(rootDir, ".couple-space");

const subdirs = [
  "config",
  "data",
  path.join("data", "pocketbase"),
  "state",
  "log",
  path.join("log", "next"),
  path.join("log", "pocketbase"),
  "cache",
];

for (const subdir of subdirs) {
  const target = path.join(coupleSpaceHome, subdir);
  fs.mkdirSync(target, { recursive: true });
}

console.log(`Initialized .couple-space directory at: ${coupleSpaceHome}`);
