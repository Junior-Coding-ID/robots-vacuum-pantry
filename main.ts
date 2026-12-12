import { mkdirSync, writeFileSync } from "node:fs";

const entry = "My vacuum locked itself in the pantry with my snacks and texted, 'Negotiations open at noon.'";

if (entry.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`Entry length must be 1-199 characters, got ${entry.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
