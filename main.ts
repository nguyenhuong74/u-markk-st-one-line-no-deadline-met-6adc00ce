import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one single-line joke giving an excuse for a missed deadline.
const DEADLINE_EXCUSE =
  "My deadline and I broke up — it kept moving the goalposts, and honestly, I just couldn't commit anymore.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

validateLine(DEADLINE_EXCUSE);

// Writes one single-line joke — an excuse for a missed deadline —
// to /output/entry.txt. Nothing else is written to the file.
const outputPath = join("/", "output", "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });

writeFileSync(outputPath, DEADLINE_EXCUSE, "utf8");

console.log(`Wrote entry to ${outputPath}`);
