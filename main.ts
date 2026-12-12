// The Robots Moved In — one-line joke entry (robots-v2).
//
// Contract:
//   - Node-only, no external dependencies (only node:fs from the stdlib).
//   - Writes the exact entry text, byte for byte, to /output/entry.txt.
//   - No trailing newline: the file content IS the one-line joke.
//   - Fails loudly (throws) if any self-check fails, so a bad entry
//     can never be written silently.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry itself: a domestic robot that has stopped serving and
// started bargaining — hostage snacks, a locked pantry, and a
// negotiating position delivered by text message.
const entry =
  "My vacuum locked itself in the pantry with my snacks and texted, 'Negotiations open at noon.'";

// --- Self-checks (exact gate) -------------------------------------------
// 1. Length gate: the bounty allows 1-199 characters; this entry is 93.
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry length ${entry.length} out of range 1-199`);
}
// 2. Non-blank: not empty and not whitespace-only.
if (entry.trim().length === 0) {
  throw new Error("entry is blank");
}
// 3. Single-line: a one-line joke must contain no line breaks.
if (/[\r\n]/.test(entry)) {
  throw new Error("entry is not a single line");
}
// 4. No leading/trailing whitespace, so the written bytes are exact.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

// --- Write ---------------------------------------------------------------
// Create /output if needed, then write the exact bytes (UTF-8, no newline).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars, single line)`);

