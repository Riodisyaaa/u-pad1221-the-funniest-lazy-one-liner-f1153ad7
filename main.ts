// The Funniest Lazy One-Liner — make.fun entry
// Writes one original joke about being lazy to /output/entry.txt.
//
// The joke: a life coach hired to cure laziness ends up joining it.
// Fresh twist: the cure catches the disease.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "I hired a life coach to get me off the couch — now he lives here and we watch TV together.";

function main(): void {
  // Gate: the entry must be 1–200 characters, not only whitespace.
  if (JOKE.length < 1 || JOKE.length > 200) {
    throw new Error(`entry length ${JOKE.length} is outside 1–200 characters`);
  }
  if (JOKE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // One-liner means exactly one line: no newline characters allowed.
  if (/[\r\n]/.test(JOKE)) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, JOKE, "utf8");
  console.log(`wrote ${JOKE.length} characters to ${outPath}`);
}

main();
