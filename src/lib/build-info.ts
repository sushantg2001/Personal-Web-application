// Build-time facts for the live line. Read once when the static export is
// built, so every value is real or absent, never typed by hand.

import { execSync } from "child_process";

export interface BuildInfo {
  /** Short commit sha, or null when it can't be read. */
  sha: string | null;
  /** The day this build ran, ISO (YYYY-MM-DD). */
  builtOn: string;
}

function readSha(): string | null {
  // CI passes the commit in as a Docker build arg (the image has no .git).
  const fromEnv = process.env.BUILD_SHA?.trim();
  if (fromEnv) return fromEnv.slice(0, 7);
  try {
    return execSync("git rev-parse --short=7 HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    return null;
  }
}

export function getBuildInfo(): BuildInfo {
  return {
    sha: readSha(),
    builtOn: new Date().toISOString().slice(0, 10),
  };
}
