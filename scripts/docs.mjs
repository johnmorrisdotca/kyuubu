// Rewrites the lists of words from their sources by running the checks with leave to write.
import { spawnSync } from "node:child_process";
import process from "node:process";

const made = spawnSync(
  "pnpm",
  ["exec", "vitest", "run", "test/docs-repo.test.js", "-t", "the list of", ...process.argv.slice(2)],
  { stdio: "inherit", shell: process.platform === "win32", env: { ...process.env, UPDATE_DOCS: "1" } },
);
process.exit(made.status ?? 1);
