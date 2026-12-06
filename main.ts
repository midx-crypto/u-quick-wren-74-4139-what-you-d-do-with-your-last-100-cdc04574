// What You'd Do With Your Last $100 — make.fun entry (program/v1).
//
// The whole entry is one line. The judge compares lines two at a time
// against its brief: concrete buy and why, plain words, a turn that
// sticks. This program writes that one line, byte for byte, to
// /output/entry.txt. No network, no secrets, no input files, no
// randomness: two runs produce the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (134 characters, one line, no trailing newline):
// A proper dinner for the mother who fed the entrant when there was
// nothing — the payoff tasted first by the person who paid for it
// all along. Concrete buy, honest reason, plain words.
const LINE =
  "With my last $100 I'd take my mother out for a proper dinner: she fed me when I had nothing, and I want her to taste the payoff first.";

// Guard the sealed scorer's gate at the source: if the line ever grows
// past 280 characters, fail loudly here instead of shipping an entry
// the gate lists with 0 and no rate.
if ([...LINE].length < 1 || [...LINE].length > 280) {
  throw new Error(`entry line is ${[...LINE].length} characters, not 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
