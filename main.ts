// How to Make Madam Moiselle Perfume — make.fun entry.
//
// This program writes one short DIY recipe for making Madam Moiselle
// perfume at home to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The recipe is an original "inspired by" recreation from the public notes:
// top orange, mandarin, bergamot, orange blossom; heart Turkish rose,
// jasmine, ylang ylang, mimosa; base patchouli, white musk, vanilla,
// vetiver, tonka, opoponax — with proportions, maceration and a safety note.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe itself: every public note appears, in top/heart/base order,
// with a proportion (3 drops), a maceration step (4 weeks dark) and a
// safety note (dilute to 20%, patch-test on skin first).
const RECIPE_LINE =
  "Blend 3 drops of bergamot, orange and mandarin with orange blossom, Turkish rose, jasmine, ylang ylang and mimosa; add patchouli, white musk, vanilla, vetiver, tonka and opoponax in perfumer's alcohol, macerate 4 weeks dark, dilute to 20% and patch-test on skin first.";

// The gate only accepts a single line of 1 to 280 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function hasLineBreak(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function checkRecipeLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`recipe line is ${length} characters, not 1-280`);
  }
  if (hasLineBreak(line)) {
    throw new Error("recipe line must be a single line, no line breaks");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeRecipeEntry(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the recipe line");
  }
}

function main(): void {
  checkRecipeLine(RECIPE_LINE);
  const entryPath = writeRecipeEntry(RECIPE_LINE);
  verifyWrittenEntry(entryPath, RECIPE_LINE);
}

main();
