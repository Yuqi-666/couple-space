import fs from "node:fs";
import path from "node:path";

export const COUPLE_SPACE_SUBDIRS = [
  "config",
  "data",
  "state",
  "log",
  "cache",
] as const;

export type CoupleSpaceSubdir = (typeof COUPLE_SPACE_SUBDIRS)[number];

/**
 * Resolves the root `.couple-space` user directory path.
 * Uses `COUPLE_SPACE_HOME` when set, otherwise `<cwd>/.couple-space`.
 */
export function getCoupleSpaceHome(): string {
  const configured = process.env.COUPLE_SPACE_HOME?.trim();
  if (!configured) {
    return path.join(process.cwd(), ".couple-space");
  }
  return path.isAbsolute(configured)
    ? configured
    : path.resolve(process.cwd(), configured);
}

/**
 * Returns the path for a specific `.couple-space` subdirectory.
 */
export function getCoupleSpacePath(subdir: CoupleSpaceSubdir): string {
  return path.join(getCoupleSpaceHome(), subdir);
}

/**
 * Ensures all `.couple-space` subdirectories exist on disk and returns their paths.
 */
export function ensureCoupleSpaceDirs(): Record<CoupleSpaceSubdir, string> {
  const home = getCoupleSpaceHome();
  const resolved = {} as Record<CoupleSpaceSubdir, string>;

  for (const subdir of COUPLE_SPACE_SUBDIRS) {
    const dirPath = path.join(home, subdir);
    fs.mkdirSync(dirPath, { recursive: true });
    resolved[subdir] = dirPath;
  }

  return resolved;
}
