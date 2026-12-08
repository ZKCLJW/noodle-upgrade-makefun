// One Packet, One Genius Upgrade — entry program (Node 22, stdlib only).
// Writes exactly one sentence naming the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Whisk a spoonful of white miso and a knob of nutty brown butter into the steaming broth, then shower the bowl with smoky charred scallion tops and crackling toasted sesame seeds.";

// --- validation: exactly 1 sentence, at most 180 characters ---
const trimmed = SENTENCE.trim();
if (trimmed.length === 0) {
  throw new Error("entry sentence is empty");
}
if (trimmed.length > 180) {
  throw new Error(
    `entry sentence is ${trimmed.length} characters, over the 180 limit`,
  );
}
// Exactly one sentence: exactly one sentence-terminating mark, at the end.
const terminators = trimmed.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(trimmed)) {
  throw new Error(
    `entry must be exactly 1 sentence (found ${terminators.length} terminators)`,
  );
}
// No hidden second sentence: no lowercase word following a period inside.
if (/\.\s+[a-z]/.test(trimmed)) {
  throw new Error("entry appears to contain more than one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, trimmed + "\n", "utf8");
console.log(`Wrote ${trimmed.length} chars to ${outPath}`);
console.log(trimmed);
