// The Excuse You Blurt Out After Wiping Production
// make.fun bounty u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
//
// Writes one spoken line to /output/entry.txt: the excuse a developer blurts
// the instant the production database is gone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I dropped prod because the prompt asked 'are you sure?' and I was sure it was staging — our last backup is 847 days old.";

function validateExcuse(text) {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`excuse must be 1-140 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
}

function writeExcuseChecked(outDir, text) {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== text) {
    throw new Error("round-trip check failed: written file differs from the excuse");
  }
  return outPath;
}

function main() {
  validateExcuse(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = writeExcuseChecked(outDir, EXCUSE);
  console.log(`wrote ${outPath}: ${[...EXCUSE].length} characters`);
}

main();
