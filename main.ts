// Standup Status: The AI Agent One-Liner — entry for make.fun competition
// Writes the 97-char standup status to entry.txt.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Shipped 0 lines, reviewed 847. Working on: my own pull request. Blocked: the reviewer is also me.";

const OUTPUT_FILE = "entry.txt";

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY);
