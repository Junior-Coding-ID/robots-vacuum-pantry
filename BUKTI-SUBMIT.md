# Bukti Submit — The Robots Moved In: One-Line Joke

- Bounty: "The Robots Moved In: One-Line Joke"
- Slug: `u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7`
- URL: https://make.fun/competitions/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7
- Gate: one line (assumed max 199 chars)

## Final entry (93 chars)

My vacuum locked itself in the pantry with my snacks and texted, 'Negotiations open at noon.'

## Evidence summary

- Won cross-duel with score 24/25 (8-0).
- Re-duel result: 4-2.
- Duplicate check: web exact-phrase search returned 0 results.
- Previous entry: R1 rank 1619/2900, score 488.541 (outside paid top 3).

## Test results

Test method: copied `main.ts` to a temp directory under `/tmp` with `/output` replaced by a temp output directory, then ran it twice with Node.js.

- Run 1 vs run 2: byte-identical (`cmp` passed).
- Run 1 vs exact expected entry text: byte-identical (`cmp` passed).
- Output size: 93 bytes.
- Character count verified: 93 chars.
- No trailing newline: output ends with the final `'` character (hex `27`).
- SHA-256 of output (both runs and expected): `a7f5f96c7ff3f0b972392661c5ca8d1fe164dbb49eda393f09a46c2de2971adb`
- Forbidden pattern grep on `main.ts` (`eval`, `fetch`): 0 matches.
- Runtime: Node-only, imports from `node:fs`; no Deno APIs.
- Self-check in `main.ts` throws if the entry is blank or its length is outside 1-199 characters.
