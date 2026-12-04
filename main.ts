import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: the funniest late-for-work excuse we could write.
// Fresh angle (no traffic, no alarm clock, no flat tyre): the cat
// negotiates. Said straight-faced at the office door.
const ENTRY =
  "Sorry I'm late — my cat held my car keys hostage and only released them after I signed a treaty in treats.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

// Gate check (mirrors RULES.txt): UTF-8 text, 1-120 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${ENTRY.length} characters`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters)`);
