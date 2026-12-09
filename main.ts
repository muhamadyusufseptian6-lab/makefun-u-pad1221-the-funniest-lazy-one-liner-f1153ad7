// The Funniest Lazy One-Liner — make.fun entry.
// Writes one joke, a single line about being lazy (141 characters),
// to <MAKEFUN_OUTPUT_DIR>/entry.txt. Deterministic, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I built a 6-reminder, 2-app system with a $4 timer to beat procrastination. It gave up in 11 seconds and now reminds me to stay on the couch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
