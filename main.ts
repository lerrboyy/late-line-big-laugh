// Late Line, Big Laugh — one-line excuse for being late to work.
// The entry is a single line of text, written to /output/entry.txt.
// The competition gate requires UTF-8 text of 1 to 140 characters,
// so the line is validated against that bound before it is written.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Setup: the narrator is on the bus, on time, doing everything right.
// Twist: mid-route the driver announces it is his last day.
// Payoff: he drives the whole bus to his farewell breakfast instead of
// the office — the narrator is late because he was, against his will,
// a guest at a stranger's retirement party.
const LINE =
  "Sorry I'm late — the bus driver announced mid-route it was his last day, so he drove us to his farewell breakfast instead of the office.";

function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  // Clear only the CONTENTS of the output directory, never the directory
  // itself: /output is a mount point for the grader and removing it fails.
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("entry must be a single line");
  }
  clearOutputDir(OUTPUT_DIR);
  // No trailing newline: the gate counts the file's characters.
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  // Read back and confirm the file on disk is byte-for-byte the line.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("round-trip check failed: entry.txt differs from the line");
  }
  console.log(`wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
}

main();
