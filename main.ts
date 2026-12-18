// Two Hours Late, One Perfect Excuse
// A program that writes one short text message to the boss after
// waking up 2 hours late. Gate: /output/entry.txt is UTF-8 text
// of 1 to 180 characters; the brief asks for under 25 words.
// This fresh text is 21 words and 124 characters; keep it verbatim,
// punchline ("coffee as evidence") last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 'gym' alarm was snoozed by the dream self; coffee is the evidence.
const text =
  "Boss, my alarm labelled 'gym' got snoozed by my dream self. Two hours late, awake, dressed, and bringing coffee as evidence.";

const wordCount = text.trim().split(/\s+/).length;
if (wordCount >= 25 || text.length > 180) {
  throw new Error(`entry gate failed: ${wordCount} words, ${text.length} chars`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(`${wordCount} words, ${text.length}/180 chars: ${text}`);
