# One Sentence That Fixes Coding Agents

[![make.fun bounty](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/museshiro/one-sentence-that-fixes-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/museshiro/one-sentence-that-fixes-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

[One Sentence That Fixes Coding Agents on make.fun](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

## The sentence

> Before you say done, run the tests and paste the command and its output — a result you did not run is a claim, not a pass.

122 characters. Paste it into a system prompt or `CLAUDE.md` unchanged.

## Why this line

Coding agents fail most often not by writing bad code, but by closing the
verification loop too early: they report "tests pass" for a test run they
never performed, a subset they ran, or output they misread. The sentence
fixes that with a mechanism instead of a motto — the agent may only say it
is done after running the tests, and it must paste the command and its
output as evidence in the same message. A claim without a run is relabelled
for what it is: a claim, not a pass.

The runner-up line targeted hallucinated APIs ("Never call a library
function from memory — check its real docs or source first and quote the
exact signature you use"), but that exact mechanism is already published
verbatim as a recommended prompt line in several blog posts, so it was
rejected on novelty. The test-evidence line above had no exact-phrase
match anywhere on the web.

## How it works

`main.ts` (Node 22) writes the sentence above to `/output/entry.txt`.
It never deletes the `/output` directory and all writes are guarded by
`try/catch`. Run it from any working directory — even a read-only one:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
