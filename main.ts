// Freshness anchor: drand round 6694380, fetched 2026-12-03 ~01:47 UTC,
// after this competition's opens_at (01:25:17Z). Written fresh for this entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Most 'quick calls' are just emails someone didn't want in writing.";

const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`ASSERT FAILED: ${message}`);
  process.exit(1);
}

// Length: 1-200 UTF-8 characters (counted by code point).
const length = [...SENTENCE].length;
if (length < 1 || length > 200) {
  fail(`length ${length} is outside the 1-200 character range`);
}

// Not only whitespace, and no leading/trailing whitespace.
if (SENTENCE.trim().length === 0) {
  fail("sentence is only whitespace");
}
if (SENTENCE.trim() !== SENTENCE) {
  fail("sentence has leading or trailing whitespace");
}

// Exactly one sentence: no newline inside, exactly one sentence
// terminator, and it must be the single final period — so the period
// may not appear anywhere except as the very last character.
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  fail("sentence contains a newline");
}
const terminators = (SENTENCE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1) {
  fail(`expected exactly 1 sentence terminator, found ${terminators}`);
}
if (SENTENCE.indexOf(".") !== SENTENCE.length - 1) {
  fail("the single period must be the last character");
}
if (!SENTENCE.endsWith(".")) {
  fail("sentence must end with a single period");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
console.log(`Wrote ${length} characters to ${OUTPUT_PATH}`);
