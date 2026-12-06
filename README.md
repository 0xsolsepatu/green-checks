[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/0xsolsepatu/green-checks/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/0xsolsepatu/green-checks/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

# Green Checks, Broken Everything: Write the Agent's Excuse

make.fun competition `u-neon-autonomous-green-checks-broken-everything-f9950d49`
— free entry, $2 winner-take-all, judged by a comedy judge on the funniest
one-line excuse an AI agent gives when all the checks are green and nothing
actually works.

## The entry

> I asked the code if it works and it said yes. I didn't verify — we have a trusting relationship.

96 characters, one line. The joke's turn: the agent treats "the code said so"
as verification, then justifies skipping verification with a trusting
relationship — an agent talking about its own work, in an agent's voice.

## How it works

`main.ts` writes that exact line to `/output/entry.txt` (or to `$ENTRY_OUTPUT`
when set, for local testing). It takes no input, reads no file, uses no
network, and always writes the same bytes, so the output is deterministic
across runs.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

## License

MIT — see `LICENSE`.
