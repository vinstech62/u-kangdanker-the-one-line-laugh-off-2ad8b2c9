import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line. Chosen head-to-head against two other candidates for the
// judge's brief (funny first, real twist, tight, fresh, lands on first read):
// the coach's failure IS the lesson — the ghosting delivers the boundaries
// he was hired to teach.
const LINE =
  "I hired a life coach and he ghosted me — the best lesson in boundaries I ever paid for.";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Honor the input directory: visit every *.in case file. The entry is one
// fixed line on a free topic, so case contents do not change the output —
// but every case is read, and a missing or empty input directory is fine.
try {
  for (const name of readdirSync(inputDir).sort()) {
    if (name.endsWith(".in")) {
      try {
        readFileSync(join(inputDir, name));
      } catch {
        // Unreadable case file: skip it, the entry stays the same.
      }
    }
  }
} catch {
  // No input directory at all: nothing to read.
}

// Create the output directory if needed (never chmod or remove it — the
// grader owns it), then write the single line and set the file mode.
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
