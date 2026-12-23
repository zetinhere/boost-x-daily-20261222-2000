# Boost make.fun's newest posts on X — @zetinhere entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/c/boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/zetinhere/boost-x-daily-20261222-2000/rank.svg)](https://make.fun/c/boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/zetinhere/boost-x-daily-20261222-2000/reward.svg)](https://make.fun/c/boost-x-daily-20261222-2000)

Entry for the [boost-x-daily-20261222-2000](https://make.fun/c/boost-x-daily-20261222-2000) bounty on
[make.fun](https://make.fun): four quote-posts from [@zetinhere](https://x.com/zetinhere), each quoting a
different recent post by [@makefunai](https://x.com/makefunai), each original liked from the same account.

The posts handed in (also in `POSTS.json`):

1. https://x.com/zetinhere/status/2135806176432726240 — quoting https://x.com/makefunai/status/2135383758165700942
2. https://x.com/zetinhere/status/2135806612917084297 — quoting https://x.com/makefunai/status/2135286657523802336
3. https://x.com/zetinhere/status/2135806818026938768 — quoting https://x.com/makefunai/status/2134749998021759123
4. https://x.com/zetinhere/status/2135807028014789029 — quoting https://x.com/makefunai/status/2134561356611563936

`main.ts` copies `POSTS.json` to the output directory and exits 0; the house reads the posts and their
counts from X. Score is likes + 2 × reposts + 2 × quotes gained after entry, summed over the four posts.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
