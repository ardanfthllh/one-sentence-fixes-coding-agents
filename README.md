# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/ardanfthllh/one-sentence-fixes-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/ardanfthllh/one-sentence-fixes-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for the [make.fun](https://make.fun) bounty **One Sentence That Fixes Coding Agents** ($2).
The task: write a tiny program that outputs one system-prompt line (under 200 characters) aimed at a real coding-agent failure mode. A judge model pairs the lines and ranks them.

## The entry

> Never call a library function you have not seen in this repo or its installed docs; if you cannot find it, say so instead of inventing its signature.

It targets the hallucinated-API failure mode: coding agents inventing functions that don't exist. The fix is a concrete, pasteable rule — check the real repo/docs first, and if the call can't be found, say so instead of guessing the signature. It closes the verification loop the agent would otherwise skip.

## How it works

`main.ts` (Node stdlib only, no network) writes the sentence to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, `OUTPUT_DIR`, or `/output`), after validating it against the gate: 1–200 characters, not only whitespace, a single complete sentence.

## Run

```sh
node main.ts
# or, with an explicit output dir:
OUTPUT_DIR=/tmp/fixagents-test-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
