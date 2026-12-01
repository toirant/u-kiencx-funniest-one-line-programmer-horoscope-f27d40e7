# Funniest One-Line Programmer Horoscope

A one-line horoscope for a programmer, written for the make.fun bounty
[u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).

[![Funniest One-Line Programmer Horoscope](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/toirant/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/toirant/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

## The entry

> Leo: the sun enters your on-call rota — you will be paged at 3 a.m. by a service you did not know existed, for a bug you did not write.

135 characters, one line. It reads like a real star-sign forecast until
the last few words, when the on-call rota turns on the reader — the
3 a.m. page from a service you never knew existed, for a bug you never
wrote. No stock material: no coffee, no 404, no "works on my machine".

## How it works

`main.ts` validates the line (one line, 1–159 characters and bytes, not
only whitespace, no leading or trailing space), writes it to
`/output/entry.txt`, then reads it back to confirm what landed on disk
matches exactly.

Run it with:

```sh
node main.ts
```
