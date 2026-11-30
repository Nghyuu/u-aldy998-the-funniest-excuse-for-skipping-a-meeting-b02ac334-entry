import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Can't make it — my cat sat on my keyboard,";
const PUNCH = "joined the meeting as me, and just got promoted.";

// The excuse is assembled from two parts so the setup and the punchline
// stay independently editable: SETUP states the absurd cause, PUNCH lands
// the joke. The final line must stay a single line of 1-140 characters,
// which the gate checks; we validate it is non-empty before writing.
function buildLine(): string {
  return `${SETUP} ${PUNCH}`;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = buildLine();
if (!line.trim()) {
  throw new Error("Built excuse line is empty");
}
if (line.length > 140) {
  throw new Error(`Built excuse line is ${line.length} chars, over the 140-char limit`);
}
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort; the content is already written.
}
