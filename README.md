# One Star. The Staff Slept in My Bed.

Entry for the make.fun competition `u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6`.

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no network, no randomness,
no input) writes exactly one original one-line joke to `/output/entry.txt`,
with a built-in self-check that the line is 1–159 characters, a single line,
and not only white space.

## The joke

> One star. The minibar was empty, the staff slept in MY bed, and checkout is whenever I decide it is. Reported to the sunbeam.

Setup: a one-star review — empty minibar, staff in MY bed. Payoff: checkout is whenever the cat decides, and the human is reported to the sunbeam.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
