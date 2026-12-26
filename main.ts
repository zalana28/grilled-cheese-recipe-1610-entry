// One-Line Recipe for the Perfect Grilled Cheese Sandwich
//
// Design notes, against the brief (one line, 200 characters or fewer,
// cookable exactly as written, one memorable trick):
//   - Bread and fat: thick sourdough holds a heavy filling without
//     going limp, and mayonnaise on the outsides browns more evenly
//     than butter because it spreads thin and its egg and oil crisp
//     at low heat without burning.
//   - Cheese blend with jobs: sharp cheddar for flavour, Gruyere for
//     the nutty melt, mozzarella for the pull; grated and spread
//     edge-to-edge so no bite is bare bread and it melts before the
//     crust over-browns. 100g total is generous but not leaking.
//   - Low and slow, lidded: 4min/side on low with a lid traps steam
//     so the centre melts through; the final 30s uncovered is the
//     trick's second half, driving the steam off so the crust
//     re-crisps instead of steaming soft.
//   - Rest 1min before cutting lets the cheese set just enough to
//     stay in the sandwich instead of running onto the board.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Mayo the outsides of 2 thick sourdough slices, fill edge-to-edge " +
  "with grated 40g sharp cheddar, 40g Gruyere, 20g mozzarella; cook " +
  "low 4min/side, lidded, then 30s uncovered; rest 1min before cutting.";

const REQUIRED = [
  "sourdough", "cheddar", "Gruyere", "mozzarella",
  "Mayo", "low 4min/side", "lidded", "30s uncovered",
];

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("recipe must be a single line");
  }
  if (!/^[ -~]+$/.test(line)) {
    throw new Error("recipe must be plain ASCII");
  }
  if (line.length > 200) {
    throw new Error(`recipe is ${line.length} characters, over the 200 limit`);
  }
  for (const token of REQUIRED) {
    if (!line.includes(token)) {
      throw new Error(`recipe is missing required detail: ${token}`);
    }
  }
}

check(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters, written to ${out})`);
