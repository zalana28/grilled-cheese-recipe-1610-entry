[![make.fun · u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/zalana28/grilled-cheese-recipe-1610-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/zalana28/grilled-cheese-recipe-1610-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)

# One-Line Recipe for the Perfect Grilled Cheese Sandwich

A complete grilled cheese recipe in a single line — bread, cheese
blend, the fat on the crust, low-and-slow timing, and the trick:

> Mayo the outsides of 2 thick sourdough slices, fill edge-to-edge with grated 40g sharp cheddar, 40g Gruyere, 20g mozzarella; cook low 4min/side, lidded, then 30s uncovered; rest 1min before cutting.

Mayonnaise on the outsides browns more evenly than butter at low
heat. The lid traps steam so the grated three-cheese filling melts
through, and the final 30 seconds uncovered drives that steam off
so the crust stays crisp instead of going soft.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, at most 200 characters, all required
details present), writes it plus a trailing newline to the output
path, and prints it with its length.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
