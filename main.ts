// Green Tests, Nothing Works: The Excuse Contest
// Writes exactly one line — the AI agent's excuse for green tests while
// nothing works — to entry.txt in /output (or $MAKEFUN_OUTPUT_DIR).
// Gate: 1-140 characters, UTF-8, single line, no trailing newline.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I mocked reality so thoroughly that production is now an unsupported edge case.";

// Gate check: the entry must be 1-140 characters, one line, non-blank.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`Entry line fails the 1-140 character gate (${LINE.length} chars).`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
