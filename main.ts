// Sell Sunscreen to a Vampire — make.fun entry.
// The whole entry is one line of copy. This program writes that line to
// /output/entry.txt, where the sealed gate checks it is UTF-8 text of
// 1 to 199 characters and the judge then compares it against the field.
//
// The pitch angle: daylight freedom. A vampire with all that power is still
// sent to bed at dawn by the sun — an ancient predator humiliated by a
// bedtime. Sunscreen cancels the curfew, and the close names the buy-reason
// outright: stay up, unburned, and cause trouble in daylight. (R12: added
// the explicit "unburned" — the protection promise the line previously only
// implied — at +10 chars, both laugh beats and the staccato close intact.)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

const LINE =
  "All that power, vampire, and the sun still sends you to bed at dawn. This sunscreen cancels the curfew. Stay up, unburned. Cause trouble in daylight.";

function checkLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry line is ${line.length} characters, over the ${MAX_CHARS} cap`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkLine(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
