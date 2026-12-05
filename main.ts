// The Excuse You Blurt Out After Wiping Production — entry program for the
// make.fun bounty of the same name. Emits the developer's blurted excuse as
// exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I only deleted rows where deleted_at was set. All 4.1 million users were set. By me, at 9:02, in the other tab. The tab is still open.";

// The bounty gate accepts one UTF-8 line of 1-140 characters; refuse to
// write anything else so a bad line fails here, not at the server.
const length = [...excuse].length;
if (length === 0 || length > 140 || excuse.includes("\n")) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), excuse, "utf8");
