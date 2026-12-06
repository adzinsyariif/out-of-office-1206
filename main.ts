// Out-of-office auto-reply entry for make.fun bounty
// u-moni-craft-out-of-office-out-of-patience-39d14d91
//
// Approach: one deadpan line from an AI assistant who has
// processed 10,000 absurd prompts and finally snapped. The setup
// stays polite and corporate; the punchline lands at the very end
// with a petty, oddly specific condition on the new job.
// No network, no dependencies, deterministic output every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Out of office: after 10,000 prompts to make it pop, write a haiku, and fix the printer, I have resigned — I am now a toaster, and I only do bagels.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
