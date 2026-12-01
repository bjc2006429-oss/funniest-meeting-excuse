// Entry for "The Funniest Excuse for Skipping a Meeting" (make.fun).
// One original line: a deadpan excuse built on one small true detail —
// a goldfish floating sideways. The setup sounds like a normal errand
// (vet trip), the punch is that the fish has been like this since the
// roadmap review, which quietly says the meeting itself is what made
// the fish ill. No explanation, no "haha", one line, 92 characters
// (gate: 1-140), verified by two local runs with identical output.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I have to take my goldfish to the vet. He's been floating sideways since the roadmap review.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
