// One Star for Monday — make.fun bounty u-clever-harbor-75-one-star-for-monday-9ead4a61
//
// Writes a single line to /output/entry.txt: a one-star review of Monday
// written as if Monday were a restaurant. At most 25 words, plain text.
//
// The grader runs this with Node 22 and sets MAKEFUN_OUTPUT_DIR=/output.
// Locally, pass an output directory as the first argument, or it falls
// back to ./output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final one-liner: the diner came in for the weekend and got seated at
// Monday instead — table, server, dish and bill all go wrong at once.
const ENTRY =
  "One star. Walked in for the weekend, got seated at Monday. Cold coffee, rude waiter, and a bill for a weekend I never had.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
