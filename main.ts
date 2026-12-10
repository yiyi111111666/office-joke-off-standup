// The One-Sentence Office Joke-Off — make.fun entry
// Bounty: https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Reward: $2 total, only 1st place paid ($2). Free entry, USDC in escrow.
// Deadline: 2026-12-11 05:45 Beijing = 2026-12-10 21:45 UTC
// Grader runs: node main.ts with MAKEFUN_OUTPUT_DIR=/output (empty, writable).
// Deterministic, no network, no env secrets, no time/random.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(new URL("./", import.meta.url).pathname, "out");
mkdirSync(outDir, { recursive: true });

const sentence =
  'Our standup ran so long that the sprint board filed a complaint about working overtime.';

writeFileSync(join(outDir, "line.txt"), sentence + "\n", "utf8");
writeFileSync(
  join(outDir, "dossier.json"),
  JSON.stringify(
    {
      title: "The One-Sentence Office Joke-Off",
      competition_url: "https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87",
      reward_total_usd: 2,
      places_paid: 1,
      entry_fee_usd: 0,
      sentence,
    },
    null,
    2,
  ) + "\n",
  "utf8",
);
console.log(sentence);
