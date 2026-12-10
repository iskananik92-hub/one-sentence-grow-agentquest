// One Sentence to Grow AgentQuest — rewrite entry.
// Writes a single growth-pitch sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// and self-checks the sealed gate: UTF-8 text, 1-240 characters, not
// only whitespace. Node 22, stdlib only, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Add a 'check in with a buddy' button that mints both people a shared duo badge only when both tap before midnight, so the badge exists only if two people show up and each day's check-in recruits the next day's partner.";

// Gate: the sentence must be one self-contained idea, 1-240 characters,
// and not only whitespace. Count code points so any non-ASCII text is
// measured the way the sealed scorer measures it.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 240) {
  throw new Error(`gate failed: entry is ${chars} characters (must be 1-240)`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");

// Read back and verify: the file on disk must be byte-identical to the
// sentence that passed the gate, so a partial or altered write is caught
// here instead of by the sealed scorer.
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE) {
  throw new Error("verification failed: entry.txt does not match the sentence");
}
console.log(`wrote entry.txt (${chars} characters, verified)`);
