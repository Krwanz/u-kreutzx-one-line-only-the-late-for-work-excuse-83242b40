# One Line Only: The Late-for-Work Excuse Contest

[![make.fun competition](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![repo rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/Krwanz/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/rank.svg)](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![repo reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/Krwanz/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/reward.svg)](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

Entry for the [One Line Only: The Late-for-Work Excuse Contest](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40) on make.fun.

## The entry

`main.ts` writes a single line — the funniest late-for-work excuse we could
invent — to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (default `output/`):

> Sorry I'm late — my cat held my car keys hostage and only released them after I signed a treaty in treats.

Fresh angle, no traffic jam, no alarm clock, no flat tyre: the cat negotiates,
and the line is written to be said straight-faced at the office door.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. The program is deterministic: it writes the
same bytes on every run, and refuses to write an entry outside the gate
(1–120 characters, not only white space).
