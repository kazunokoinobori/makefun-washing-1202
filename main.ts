// The washing machine speaks, and it is not sorry.
// No missing-sock gag here: the machine simply obeyed. One red sock plus
// a white wedding dress went in, and it washed exactly what it was told
// to wash — the horror is the obedience itself. The voice stays flat and
// literal throughout, and the verdict lands in the final three words.
// 132 chars; the gate allows 1–280. Verified by a local run.

import * as files from "node:fs";
import * as paths from "node:path";

const entry = {
  line: "You loaded me with a single red sock and a white wedding dress. I did what you asked. I always do what you ask. That is the problem.",
  maxChars: 280,
};

function countChars(s: string): number {
  let total = 0;
  for (const _ch of s) total += 1;
  return total;
}

function run(cfg: typeof entry): void {
  if (/\n/.test(cfg.line)) {
    throw new Error("the entry must fit on one line");
  }
  const total = countChars(cfg.line);
  if (total < 1 || total > cfg.maxChars) {
    throw new Error(`entry has ${total} chars; max is ${cfg.maxChars}`);
  }
  const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  files.mkdirSync(folder, { recursive: true });
  const dest = paths.join(folder, "entry.txt");
  files.writeFileSync(dest, cfg.line + "\n");
  const saved = files.readFileSync(dest, "utf8");
  if (saved !== cfg.line + "\n") {
    throw new Error("saved entry does not match");
  }
  console.log(`entry.txt written with ${total} characters`);
}

run(entry);
