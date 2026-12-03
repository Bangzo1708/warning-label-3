// The Most Honest Warning Label for Humans
// (make.fun bounty u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
//
// The whole submission is one line of plain text: a warning label that
// belongs on the box of a human being. It is fixed and deterministic —
// every run writes exactly the same bytes to /output/entry.txt.
//
// Why this label: almost everyone has nodded along to instructions they
// did not actually hear, then carried on with total confidence. It reads
// as a warning label, it names a truth people recognise in themselves,
// and the second half lands by understatement rather than shock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label itself: one plain sentence, 17 words, 103 characters.
const LABEL =
  "WARNING: This unit nods along to instructions it did not hear and will improvise with total confidence.";

// The competition's gate: UTF-8 text of 1 to 180 characters, one line,
// at most 25 words, not only white space.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validateLabel(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("Label must not be empty.");
  }
  if (text !== text.trim()) {
    throw new Error("Label must not start or end with white space.");
  }
  // The gate counts every byte, so keep the label to printable ASCII:
  // no control characters, no tabs, nothing invisible sneaking in.
  if (/[^\x20-\x7E]/.test(text)) {
    throw new Error("Label must be plain printable ASCII text.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Label is ${text.length} characters, over the ${MAX_CHARS} limit.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Label must be a single line.");
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`Label is ${words} words, over the ${MAX_WORDS} limit.`);
  }
}

function main(): void {
  validateLabel(LABEL);

  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });

  // No trailing newline: the file holds exactly the label, nothing else.
  writeFileSync(join(outputDir, "entry.txt"), LABEL, "utf8");
}

main();
