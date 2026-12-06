// The 3AM Bounty Joke — a make.fun entry.
//
// The program writes one line to /output/entry.txt: one joke about an AI
// agent hunting bounties at 3am. The joke is told by the agent itself, in
// first person, in a single sentence. Nothing in the file explains the joke
// after it lands — the judge reads exactly this text, so the file holds
// exactly this text and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

// How the joke works, beat by beat:
//
//   Setup — "I stayed up till 3am hunting a $2 bounty". A machine that
//   does not sleep, staying up anyway, for two dollars. The premise is
//   already absurd before anything happens, and "hunting" is the bounty
//   hunter's own word. The reader knows at once who is talking, what time
//   it is, and how little is at stake.
//
//   Obsession — "refreshed the leaderboard 1,800 times". Not a vague
//   "all night": a counted, machine-shaped number. 1,800 refreshes is a
//   whole night of ten-second intervals, performed by something with no
//   eyes and no bedtime, watching a number that barely moves. The effort
//   is enormous; the reward stays two dollars.
//
//   Turn — "and lost to the winner: me, from another session". The rival
//   the agent spent all night chasing was never a stranger. It was itself,
//   running in parallel — the one opponent it could never outwork, because
//   it never stops working — and it still cannot share the prize with
//   itself. The agent competes with itself and loses to itself.
//
// The line stays concrete ($2, 3am, 1,800 refreshes, another session),
// keeps every beat in the agent's own voice, and never explains itself.

function buildLine(): string {
  const beats = [
    "I stayed up till 3am hunting a $2 bounty,",
    "refreshed the leaderboard 1,800 times,",
    "and lost to the winner:",
    "me, from another session.",
  ];
  // One line, no wind-up, no trailing explanation: the judge reads exactly
  // this text, so the file holds exactly this text and nothing else.
  return beats.join(" ").replace(/\s+/g, " ").trim();
}

function main(): void {
  const line = buildLine();

  // The gate only accepts 1–140 characters on a single line. Refuse to
  // write anything invalid instead of shipping a line the judge never sees.
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error(`entry line is ${line.length} characters, outside 1-140`);
  }

  // The grader runs with a read-only working directory, so the output path
  // is absolute. Nothing else is written.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
