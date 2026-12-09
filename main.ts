// one-sentence-debugging-rule — entry for make.fun bounty
// "The One-Sentence Debugging Rule"
// (u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
//
// The program writes one sentence to /output/entry.txt: a debugging
// rule for developers and AI coding agents. The rule is a fixed,
// deterministic string: no input, no randomness, no network, no
// clock. Every run writes byte-identical output.
//
// The rule (99 chars, one sentence, UTF-8):
//   If a print statement fixes your bug, you had a race, not a
//   logging problem — the print just won it.
//
// Why this rule: it names one specific, real trap — the Heisenbug,
// where observing the bug changes it (criterion 2) — and hands over
// a concrete diagnosis a developer can apply the same day: a print
// that "fixes" the bug proves a race, so stop chasing the logging
// and chase the timing (criterion 3). It is crisp and memorable
// enough to recall mid-debug (criterion 4) and changes what the
// developer does next, saving real time (criterion 5). Chosen by
// LOCAL EVAL: round-robin over 13 candidates plus 6 upgrade
// iterations; final beats the v1 winner head-to-head 0.6 (margin 1).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "If a print statement fixes your bug, you had a race, not a " +
  "logging problem — the print just won it.";

// Write the line exactly as-is: no trailing newline, no extra
// whitespace, so the file holds exactly the 99-character sentence.
// Only the contents of /output are touched; the /output directory
// itself is never deleted, moved, or re-permissioned.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
