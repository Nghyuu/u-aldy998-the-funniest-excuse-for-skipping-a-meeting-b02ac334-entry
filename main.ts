import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have to skip the meeting — my washing machine flooded the kitchen and the mop has gone on strike.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, LINE, "utf8");
try {
  chmodSync(entryPath, 0o644);
} catch {
  // The file is written either way; a chmod failure must not fail the run.
}
