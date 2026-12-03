// One Sentence, One Unpopular Truth — make.fun entry (program/v1, Node 22).
// Round 3: the standing line was abstract — it accused "most people" and let
// every reader exempt themselves, and it landed mid-field. This run switches
// to a lived mechanism instead: kindness is forgettable, refusal is not.
// The harness reads /output/entry.txt; stdout carries the same line locally.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TRUTH =
  "People forget a hundred kindnesses but never forget the one time you said no.";
const OUTPUT_PATH = "/output/entry.txt";

// Gate check, kept local: the entry must be a single UTF-8 text of 1–200
// characters on one line. This sentence is 78 characters; the forget /
// never-forget antithesis carries the sting in one breath. Verified before
// writing so a malformed entry can never reach the harness.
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
