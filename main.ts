// One Line: The Fridge at Midnight
// The crime is not the eating; it is the forged label of plenty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 12:03 I opened the fridge, ate half of Daniel's lasagne labeled 'tomorrow,' rebuilt the rest into a smaller, sadder lasagne, and relabeled it 'plenty for tomorrow'.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-280 gate`);
}
const sentenceEnds = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  throw new Error("entry must be one trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
