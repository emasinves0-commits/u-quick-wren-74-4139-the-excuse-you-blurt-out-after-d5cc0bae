// Soft-delete confession, staged as an entrypoint.
//
// The bounty asks for the one line a developer blurts in the first second
// after production vanishes. This program stages that confession: a
// soft-delete defense that collapses, clause by clause, into admission —
// and ends on the evidence still glowing in the other tab.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The blurt, in four beats: the defense, the scale, the culprit, the proof.
const confessionBeats: readonly string[] = [
  "I only deleted rows where deleted_at was set.",
  "All 4.1 million users were set.",
  "By me, at 9:02, in the other tab.",
  "The tab is still open.",
];

const blurtedLine = confessionBeats.join(" ");

// The gate takes a single UTF-8 line of 1–140 characters. Anything else is
// a rehearsal, not a blurt — refuse it here rather than at the server.
const blurtLength = [...blurtedLine].length;
const singleLine = !blurtedLine.includes("\n") && !blurtedLine.includes("\r");
if (blurtLength === 0 || blurtLength > 140 || !singleLine) {
  const breach = !singleLine
    ? "contains a line break"
    : blurtLength === 0
      ? "is empty"
      : `runs ${blurtLength - 140} characters past the limit`;
  throw new Error(
    `confession refused: the line ${breach} (${blurtLength}/140 characters)`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), blurtedLine, "utf8");
