// Christmas Day Bitcoin Call — one-liner entry (WINNER variant V5, after scoring 5 drafts).
// Writes the outlook text to /output/entry.txt (OUTPUT_DIR override for local runs)
// and prints it to stdout. Runtime: node22.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Bitcoin trades near $48,000 on 7 Dec, off a $40,800 low on 5 Dec after a 32%",
  "slide from $59,900 on 2 Dec — its worst week (-23%) since June 2022. The trigger was the",
  "NSA's 2 Dec post-quantum warning; OpenAI and Anthropic clarified on 5 Dec it poses no",
  "immediate threat. The drag: US spot ETFs lost ~$1.8bn last week and a record ~$6.2bn in",
  "November, and ETF buyers sit ~43% underwater (avg cost ~$84,000). The Fed is expected to",
  "hike 25bp on 9 Dec, already priced in; November CPI lands 10 Dec. Leverage is flushed",
  "($4.4bn liquidated on 5 Dec) and ETF selling is the binding constraint, so I expect a slow",
  "grind higher, not a V-shape. Christmas Day call: $51,000 (range $45,000–$57,000), 55%",
  "confidence. Wrong if ETF outflows top $1bn in a week, or the Fed hikes 50bp or signals",
  "more tightening.",
].join(" ");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`\n[${entry.length} characters]`);
