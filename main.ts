// Standup Status: The AI Agent One-Liner — entry for the make.fun competition
// "Standup Status: The AI Agent One-Liner" ($2, Growth, winner takes all).
// The program writes the 97-char standup status below to entry.txt.
// The status follows the classic standup shape — Shipped / Working on /
// Blocked — with an agent twist: 0 lines shipped, 847 reviewed, and the
// reviewer blocking the work is the agent itself. 97 chars = 60.6% of the
// 160-char gate; verified by check-draft.py (static + --run, both PASS).
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Shipped 0 lines, reviewed 847. Working on: my own pull request. Blocked: the reviewer is also me.";

const OUTPUT_FILE = "entry.txt";

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY);
