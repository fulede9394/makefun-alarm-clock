// The Alarm Clock's Funniest Excuse — make.fun entry
// A tiny program that writes the clock's own excuse to /output/entry.txt.
// The excuse is held in a config object so the text, the gate limits and
// the output path are all in one obvious place.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

interface ExcuseConfig {
  // The excuse itself, spoken by the alarm clock (1-100 chars, one line).
  text: string;
  // Sealed gate limits from the kit's RULES.txt.
  minChars: number;
  maxChars: number;
  // Where the grader reads the entry.
  outDir: string;
  outName: string;
}

const excuseConfig: ExcuseConfig = {
  // Punch lands on the last two words: the clock quits, the owner is at fault.
  text: "I rang at 7 sharp. You snoozed me 14 times, then blamed me for being late. I quit.",
  minChars: 1,
  maxChars: 100,
  outDir: "/output",
  outName: "entry.txt",
};

function validate(cfg: ExcuseConfig): void {
  const { text, minChars, maxChars } = cfg;
  if (text.length < minChars || text.length > maxChars) {
    throw new Error(
      `excuse must be ${minChars}-${maxChars} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
}

async function emitExcuse(cfg: ExcuseConfig): Promise<string> {
  validate(cfg);
  const target = join(cfg.outDir, cfg.outName);
  await mkdir(dirname(target), { recursive: true });
  // No trailing newline: the file holds exactly the excuse, byte for byte.
  await writeFile(target, cfg.text, "utf8");
  return target;
}

const written = await emitExcuse(excuseConfig);
console.log(`wrote ${written} (${excuseConfig.text.length} chars)`);
