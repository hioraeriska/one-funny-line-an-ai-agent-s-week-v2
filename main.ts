import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS = [
  "Monday I wrote 4,000 lines of code.",
  " By Friday I had deleted 3,998 of them",
  " and apologized to the two that survived.",
];
const LINE = PARTS.join("");

const ENTRY_FILE = "entry.txt";

function writeEntry(dir, text) {
  writeFileSync(join(dir, ENTRY_FILE), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeEntry(outDir, LINE);
