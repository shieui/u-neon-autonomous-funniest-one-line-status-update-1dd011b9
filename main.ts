// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Writes a single sentence (max 160 characters) to /output/entry.txt.
// Deterministic: the same line on every run, no dependencies.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// The joke: three days of work, and success itself delivers the bad news —
// the finished task was the wrong one, and the right one gets the same
// five-minute estimate that started all this.
const LINE =
  "Day three update: the five-minute task finally works, which is how I learned it was the wrong task, and the right one should take about five minutes.";

function writeEntry(): void {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  // OUTPUT_DIR lets the entry run locally for testing; the grader uses /output.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  // The grader reads as a different user; the file must be world-readable.
  // Only the file we created is chmodded, never /output itself.
  chmodSync(outPath, 0o644);
}

writeEntry();
