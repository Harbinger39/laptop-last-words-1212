// laptop-last-words-1212 — make.fun entry for
// "The Funniest One-Line Thing Your Laptop Said Before Dying"
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt). Deterministic: run it twice and entry.txt
// is byte-identical. The line is 87 characters, within the 1–120 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tell my tabs I loved them. All forty-seven. Especially the one called 'final_final_v2'.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-120 limit`);
}

// The guard above runs before any write, so a bad edit can never leave a
// half-written or over-long entry.txt behind; the write below is the only
// file this program ever touches.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const DEST = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(DEST, LINE, "utf8");
console.log(`wrote ${DEST} (${LINE.length} characters)`);
