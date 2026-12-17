// Two Hours Late, One Perfect Excuse
// A program that writes one short text message to the boss after
// waking up 2 hours late. Gate: /output/entry.txt is UTF-8 text
// of 1 to 180 characters; the brief asks for under 25 words.
// This text is 24 words and 142 characters; keep it verbatim,
// punchline ("pancake bribe") last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Sorry boss, I woke up convinced it was Saturday, made pancakes, then checked the calendar. Two hours late — sprinting in with a pancake bribe.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
