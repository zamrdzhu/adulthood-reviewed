// adulthood-reviewed — make.fun "Adulthood, Reviewed in One Sentence" (program/v1).
//
// Writes the entry: one sentence, at most 25 words and 160 characters, in the
// voice of an online store review of being an adult — witty, painfully honest,
// and true for almost everyone. The program writes to /output/entry.txt, the
// path the grader reads, and refuses to write an entry that would fail the
// gate (empty, whitespace-only, over 25 words, or over 160 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. A two-star review: no instructions, bills not included, the free
// trial of sleeping in long expired — and, like all adulthood, non-returnable.
const ENTRY =
  "Two stars: arrived without instructions, bills not included, " +
  "and the free trial of sleeping in expired years ago; " +
  "would not recommend, cannot return.";

const MAX_CHARS = 160;
const MAX_WORDS = 25;

function main(): void {
  const text = ENTRY.trim();
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  const words = text.split(/\s+/);
  if (words.length > MAX_WORDS) {
    throw new Error(
      `entry is ${words.length} words, over the ${MAX_WORDS} limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(join("/output", "entry.txt"), text, "utf8");
  // Report what was written so the run record shows the gate check passed.
  console.log(
    `wrote /output/entry.txt (${text.length} characters, ${words.length} words)`,
  );
}

main();
