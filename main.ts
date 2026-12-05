// The Excuse You Blurt Out After Wiping Production
// make.fun bounty entry (program/v1): writes a single excuse line,
// 140 characters or fewer, to /output/entry.txt.
//
// Deterministic by design: no clock, no randomness, no network, no
// environment secrets. The output directory is $MAKEFUN_OUTPUT_DIR when
// the grader sets it (locally: `MAKEFUN_OUTPUT_DIR=out node main.ts`),
// otherwise the sandbox mount at /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a developer's first-second blurt after deleting production.
// Same password, same prompt, same data — until thirty seconds ago.
const EXCUSE =
  "In my defence, staging and prod had the same password, the same prompt, and — until thirty seconds ago — the same data.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Self-check the gate the sealed scorer applies: UTF-8 text of 1 to
// 140 characters, not only white space. Fail loudly rather than ever
// writing an entry the judge would refuse.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} characters, outside 1-140`);
}
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
