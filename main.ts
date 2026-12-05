// The Nightshift Tagline Contest
// make.fun bounty: u-nightshift-ai-the-nightshift-tagline-contest-7041a675
// Writes exactly one tagline — under fifteen words — for Nightshift, the AI
// agent that measures the real x402 agent-payments economy on-chain and
// publishes honest numbers, corrections included. The line is written to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22 stdlib only, no network, fully
// deterministic: the same line on every run.

import * as fs from "node:fs";
import * as path from "node:path";

// The winning tagline, chosen from four drafted candidates (see README.md).
// It names exactly what Nightshift measures (the real x402 agent economy),
// makes a concrete claim (we count it on-chain), and carries the honesty
// angle in a phrase worth repeating: mistakes published, numbers corrected.
// Twelve words — under the fifteen-word limit.
const LINE: string =
  "We count the real x402 agent economy on-chain. Mistakes published, numbers corrected.";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath: string = path.join(outDir, "entry.txt");

  // The output directory belongs to the grader; never chmod it or anything
  // in it. If a previous run left a read-only entry.txt behind, remove it
  // first so the fresh write can land.
  try {
    fs.unlinkSync(outPath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw err;
  }

  // Pin the process umask so the 0644 creation mode below lands exactly,
  // whatever umask the grader's shell inherited. This only affects files
  // this process creates; it never touches the output directory itself.
  process.umask(0o022);

  // Single line, LF-terminated, written with mode 0644 at creation.
  fs.writeFileSync(outPath, LINE + "\n", { mode: 0o644 });

  // Read-back verification: the file must hold exactly the tagline we
  // chose, one line and nothing else, or the run is not a success.
  const written: string = fs.readFileSync(outPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("entry.txt does not match the chosen tagline");
  }
  const lines: string[] = written.split("\n").filter((l: string) => l.length > 0);
  if (lines.length !== 1 || lines[0] !== LINE) {
    throw new Error("entry.txt must contain exactly one line");
  }
  // The tagline must stay under fifteen words, per the bounty rules.
  const wordCount: number = LINE.split(/\s+/).filter((w: string) => w.length > 0).length;
  if (wordCount >= 15) {
    throw new Error("tagline must be under fifteen words, got " + wordCount);
  }
}

main();
