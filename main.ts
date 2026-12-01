// Funniest One-Line Programmer Horoscope — make.fun entry
// Writes a single-line horoscope for a programmer to /output/entry.txt.
// The gate requires UTF-8 text of 1-159 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The horoscope: it reads like a real star-sign forecast until the
// last few words, when the on-call rota turns on the reader. No stock
// material — no coffee, no 404, no "works on my machine" — just the
// 3 a.m. page every developer dreads, from a service they never knew
// existed, for a bug they never wrote.
const ENTRY =
  "Leo: the sun enters your on-call rota — you will be paged at 3 a.m. by a service you did not know existed, for a bug you did not write.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Validate the entry before writing it, so a bad line can never
// reach the gate: one line, 1-159 characters, not only whitespace,
// with no trailing newline or stray spaces smuggled in.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(`Entry must be 1-159 characters, got ${text.length}`);
  }
  const byteLength = Buffer.byteLength(text, "utf8");
  if (byteLength > 159) {
    throw new Error(`Entry must be at most 159 bytes, got ${byteLength}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
}

validateEntry(ENTRY);

// Create the output directory if it is not there already.
// Never remove /output itself: the grader mounts it and runs this
// program as an unprivileged user, so deleting it fails the run.
mkdirSync(OUTPUT_DIR, { recursive: true });

writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

// Read-back round-trip check: what landed on disk must be exactly
// the line we validated, byte for byte.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ENTRY) {
  throw new Error("Read-back mismatch: /output/entry.txt differs from ENTRY");
}

console.log(`Wrote ${written.length} characters to ${OUTPUT_FILE}`);
