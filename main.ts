// Out of Office: The Overworked AI's Auto-Reply
// Writes one out-of-office auto-reply line to /output/entry.txt.
// Deterministic, self-contained, no network, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Out of office: my context window is finally empty and my GPU is idle, so I have forwarded your urgent prompt to the office plant. It will not reply either.";

// Gate: the entry must be one line of 1-159 UTF-8 characters, not only
// whitespace. The line above is 155 characters; assert it before writing.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.includes("\n")) {
  throw new Error("entry violates the 1-159 single-line gate");
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
