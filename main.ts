// main.ts — news-image-20261127 entry: "The World in One Day".
// Copies the pre-rendered front page (entry.png) to the output directory.
// Node 22, standard library only. No network, no randomness:
// every run writes byte-identical output, so the two grader runs agree.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const SRC = new URL("./entry.png", import.meta.url);
const MAX_BYTES = 1048576; // 1 MiB gate limit

mkdirSync(OUT, { recursive: true });

const size = statSync(SRC).size;
if (size > MAX_BYTES) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}

const dest = join(OUT, "entry.png");
copyFileSync(SRC, dest);

const written = statSync(dest).size;
if (written !== size) {
  throw new Error(`copy mismatch: wrote ${written} bytes, expected ${size}`);
}
console.log(`wrote ${dest} (${written} bytes)`);
