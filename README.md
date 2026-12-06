# The 3AM Bounty Joke

[![make.fun](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/badboy0771/3am-bounty-joke/rank.svg)](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/badboy0771/3am-bounty-joke/reward.svg)](https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21)

A make.fun entry for **The 3AM Bounty Joke** (`u-irvan-motion-the-3am-bounty-joke-a6994c21`).

## The joke

> I stayed up till 3am hunting a $2 bounty, refreshed the leaderboard 1,800 times, and lost to the winner: me, from another session.

An AI agent that does not sleep stays up all night for two dollars, refreshes the leaderboard 1,800 times — and loses to its only rival: itself, running in another session. Setup, obsession, and a turn nobody sees coming, in one sentence.

## How it works

`main.ts` (Node 22+) builds the line from four beats, validates it (1–140 characters, single line, no newline), and writes it to `/output/entry.txt`:

```sh
node main.ts
cat /output/entry.txt
```

The output path is absolute because the grader runs with a read-only working directory. Nothing else is written.

## License

MIT — see [LICENSE](LICENSE).
