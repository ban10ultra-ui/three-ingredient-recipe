// The 3-Ingredient Home Recipe That Tastes Expensive — entry program.
// Writes the one-line recipe to /output/entry.txt for the judge.
// Gate: UTF-8 text of 1 to 160 characters, not only whitespace, one line.
// The recipe names exactly three ingredients (gnocchi, butter, sage)
// and one elevating trick (browning the butter and crisping the sage
// in it, with the gnocchi fried untouched until crisp-gold).
// validate() enforces the gate before anything is written, and the
// read-back check proves the file on disk is exactly the line the
// judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "500g gnocchi, 80g butter, 12 sage leaves: fry untouched till crisp-gold, brown butter nutty, crisp sage in it, toss — 10-min crisp, silky brown-butter gnocchi.";

const OUTPUT_PATHS: string[] = ["/output/entry.txt", join("output", "entry.txt")];

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if ([...line].length > 160) {
    throw new Error(`entry line is ${[...line].length} chars, over the 160 limit`);
  }
}

function main(): void {
  validate(LINE);
  let written: string | null = null;
  for (const path of OUTPUT_PATHS) {
    try {
      mkdirSync(dirname(path) || ".", { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      written = path;
      break;
    } catch {
      continue;
    }
  }
  if (written === null) {
    throw new Error("could not write entry.txt to any output path");
  }
  const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) {
    throw new Error("written entry.txt does not match the entry line");
  }
  console.log(LINE);
}

main();
