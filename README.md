# Boost-X Daily 20261211-2000 — make.fun bounty entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/arifegy/boost-x-daily-20261211-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/arifegy/boost-x-daily-20261211-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the make.fun Boost-X daily bounty
[boost-x-daily-20261211-2000](https://make.fun/bounty/boost-x-daily-20261211-2000):
four quote posts from [@Arifegy2](https://x.com/Arifegy2), each boosting a
different @makefunai pool post at or above the edition's floor post. Every
quote carries original words, a make.fun mention, and the edition play code
`makefun-olive-rooster-oarlock`.

- `POSTS.json` — the four quote-post URLs.
- `POST_TEXTS.md` — the exact text of each quote post.
- `main.ts` — a small validator that checks the entry against the edition
  rules (post count, URL shape, distinct posts, floor post, play code).

## Validate

```sh
node main.ts
```

It prints one summary line and exits 0 when the entry is well-formed, or
prints the first problem it finds and exits 1.
