// The excuse your umbrella gave for vanishing in the rain (280 max).
//
// Variants weighed: retiring after being opened indoors and left in a
// taxi (two jokes competing), choosing the café stand after seeing a
// cousin flipped by wind (vivid, softer punch), and this one. It is
// unmistakably the umbrella talking — remembered only in rain, left in
// taxis, its broken rib dismissed as "character" — and the twist is a
// relationship breakup: it left for someone who checks the forecast
// before leaving the house, which is all it ever wanted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You only remember me when it rains, leave me in taxis, and call my broken rib 'character'—so yes, I left with someone who checks the forecast.";

// The gate: one line of English, 1 to 280 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry is ${entry.length} chars; the limit is 280`);
  }
}

validate(ENTRY);

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
