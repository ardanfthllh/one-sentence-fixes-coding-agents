// One Sentence That Fixes Coding Agents — make.fun Mini entry.
//
// Writes a single system-prompt line to <output>/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
// Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, pasteable into a system prompt or CLAUDE.md.
// It targets the hallucinated-API failure mode — the agent inventing a
// function that does not exist — and closes the loop by forcing a check
// against the real repo/docs, with an explicit fallback (say so) instead
// of guessing.
const ENTRY =
  "Never call a library function you have not seen in this repo or its installed docs; if you cannot find it, say so instead of inventing its signature.";

// Validate the entry against the competition gate before writing it.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single sentence on one line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must be a complete sentence ending with a period");
  }
}

// Resolve the output directory the grader mounts (never delete it — it is
// a mount point, so only create it if missing and write inside it).
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

assertGate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);

