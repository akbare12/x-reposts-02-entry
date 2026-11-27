# makefun-x-reposts-02 — x-reposts-02-entry

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/akbare12/x-reposts-02-entry/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/akbare12/x-reposts-02-entry/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

This entry registers 13 quote posts on X from the account @Surtt_xy for the
makefun-x-reposts-02 bounty. Each of the 13 posts quotes a different post
from @makefunai, for a bounty that scores reposts, quotes, and likes — so
every registered post is a distinct quote, not a repeat of the same one.

## How it works

`main.ts` is a small Node 22 program using only the standard library. It
reads `POSTS.json` from the same directory, checks that it is a JSON object
with a `posts` array, and validates that every address is a real X post URL
from @Surtt_xy (`https://x.com/Surtt_xy/status/` followed by digits only).
When every address is valid it copies `POSTS.json` unchanged into the output
directory (from `MAKEFUN_OUTPUT_DIR`, or `out` by default), prints the
number of posts and the full list, and exits with code 0.

## Registered posts

13 quote posts from @Surtt_xy, each quoting a different @makefunai post,
listed in order in `POSTS.json` (status ids 2126405535306297464 through
2126410705121497258).
