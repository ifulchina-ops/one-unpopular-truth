// One Sentence, One Unpopular Truth — make.fun entry (program/v1, Node 22).
// The harness reads /output/entry.txt; stdout carries the same line for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TRUTH = "Nobody is too busy to reply — you're just not the notification they were hoping for.";
const OUTPUT_PATH = "/output/entry.txt";

try {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, TRUTH + "\n", "utf8");
} catch {
  // Local runs may not have /output; stdout below still carries the entry.
}

console.log(TRUTH);
