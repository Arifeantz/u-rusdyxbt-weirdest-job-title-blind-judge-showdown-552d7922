// Weirdest Job Title: Blind Judge Showdown
// Entry: one job title, written to /output/entry.txt.
//
// The title is a real-sounding job with one gloriously specific twist:
// a dog walker whose only client is a 112-year-old tortoise. The number
// makes it concrete, the tortoise makes it instantly picturable, and the
// mismatch (a dog walker walking a non-dog, very slowly) lands on the
// first read. Deterministic: no input, no network, no randomness, no
// clock. The same bytes are written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Dog Walker for a 112-Year-Old Tortoise";

// The gate accepts 1-60 characters of non-blank UTF-8 text. Refuse to
// write anything outside that range rather than emit an invalid entry.
// The tie-break is fewer bytes, so keep the title short as well as
// within the character limit: 38 characters, 38 bytes, all ASCII.
const byteLength = new TextEncoder().encode(TITLE).length;
if (TITLE.length < 1 || TITLE.length > 60 || TITLE.trim().length === 0) {
  throw new Error(`title must be 1-60 characters, got ${TITLE.length}`);
}
if (byteLength > 60) {
  throw new Error(`title must be at most 60 bytes, got ${byteLength}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TITLE, "utf8");
