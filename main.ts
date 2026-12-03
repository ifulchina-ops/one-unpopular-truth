// One Sentence, One Unpopular Truth — make.fun entry (program/v1, Node 22).
// Resubmit: the first sentence turned out identical to an earlier entrant's,
// so this run carries a different truth. The harness reads /output/entry.txt;
// stdout carries the same line for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TRUTH =
  "Most people don't want the truth; they want their own opinion read back to them in a deeper voice.";
const OUTPUT_PATH = "/output/entry.txt";

// Gate check, kept local: the entry must be a single UTF-8 text of 1–200
// characters. This sentence is 98 characters, one line, no trailing spaces —
// verified before writing so a malformed entry can never reach the harness.
const charCount = [...TRUTH].length;
if (charCount < 1 || charCount > 200 || TRUTH.includes("\n")) {
  throw new Error(`entry out of gate bounds: ${charCount} chars`);
}

try {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, TRUTH + "\n", "utf8");
} catch {
  // Local runs may not have /output; stdout below still carries the entry.
}

console.log(TRUTH);
