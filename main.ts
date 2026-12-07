// Christmas Day Bitcoin Call — entry program.
// Writes the entry text to entry.txt inside the output directory
// ($MAKEFUN_OUTPUT_DIR when set, otherwise /output).
// Entry length verified at build time: 719 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades at $48,526 on 7 Dec 2026 (CoinGecko), up 10.9% in 24 hours and 18.8% above its $40,833 low on 5 Dec. " +
  "The rebound came despite heavy ETF selling: US spot ETFs saw $1.4B of net outflows in December to date, including $715.6M on 3 Dec, after $6.2B left in November - yet price rose, so sellers are exhausted rather than in control. " +
  "Supply stays tight: the April 2024 halving cut new issuance to 3.125 BTC per block, about 450 BTC a day. " +
  "The risk is macro: the Fed holds rates at 3.75-4.00% and decides on 9 Dec, with markets pricing a 25bp hike. " +
  "Call: $52,000 on Christmas Day, range $46,000-$56,000, confidence 60%. " +
  "Wrong if ETF outflows pass $2B in a week, the Fed hikes 50bp, or BTC closes below $44,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
