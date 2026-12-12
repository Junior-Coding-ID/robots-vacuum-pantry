import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line joke entry for make.fun slug:
// u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7
// The joke: the robot concierge treats its own resident as a visitor
// in his own apartment — automation quietly reversing who belongs.
const ENTRY = "My robot concierge issued me a visitor badge for my own apartment.";
const OUTPUT_PATH = "/output/entry.txt";
const EXPECTED_LENGTH = 66;

// Self-checks: fail loudly rather than submit a malformed entry.
// 1. Exact length guards against accidental edits to the joke.
if (ENTRY.length !== EXPECTED_LENGTH) {
  throw new Error(
    `Entry length check failed: expected ${EXPECTED_LENGTH}, got ${ENTRY.length}`,
  );
}
// 2. Single line only — the bounty asks for a one-line joke.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line (no newline characters)");
}
// 3. Non-blank — an empty/whitespace entry can never be valid.
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be blank");
}
// 4. No leading/trailing whitespace — edge spaces would change the
//    exact submitted text and its byte count.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
