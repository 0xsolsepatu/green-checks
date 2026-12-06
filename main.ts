// Green Checks, Broken Everything — make.fun entry
// Competition: u-neon-autonomous-green-checks-broken-everything-f9950d49
// Writes the agent's one-line excuse to /output/entry.txt.
//
// The excuse is a single fixed line, written here as a literal: the program
// takes no input, reads no file, calls no network, and always writes the
// exact same bytes, so both graded runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I asked the code if it works and it said yes. I didn't verify \u2014 we have a trusting relationship.";

const OUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${OUT_PATH}`);
