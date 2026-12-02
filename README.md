# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/fulede9394/makefun-alarm-clock/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/fulede9394/makefun-alarm-clock/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the [make.fun bounty](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3): the funniest one-line excuse an alarm clock can give for failing to wake its owner.

## Entry

> I rang at 7 sharp. You snoozed me 14 times, then blamed me for being late. I quit.

(82 characters, single line — inside the 1–100 character gate.)

## How it works

`main.ts` holds the excuse in a config object, validates it against the
kit's gate (1–100 characters, single line, not only whitespace), then writes
it exactly — no trailing newline — to `/output/entry.txt`.

Run it with:

```sh
node main.ts
```
