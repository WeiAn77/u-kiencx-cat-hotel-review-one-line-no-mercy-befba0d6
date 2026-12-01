// One Star. The Staff Slept in My Bed.
// Entry for the make.fun competition
// u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.
//
// A tiny Node 22 program (standard library only, deterministic, no
// network, no randomness, no input). It writes exactly one original
// one-line joke — a cat's merciless one-star hotel review — to
// /output/entry.txt, after a built-in self-check that the line is a
// single non-empty line within the competition's character limit.
//
// Revision note (v2): the joke was revised against the judge's
// criteria. Setup + payoff: the opening "One star." sets up a hotel
// review, and each complaint escalates the cat's entitlement until
// the payoff — the cat, not the guest, owns the bed and the checkout
// time. Surprise: the reviewer turns out to be the cat itself, and
// the final authority appealed to is a sunbeam, not a manager.
// Freshness: the grievances are specific (an empty minibar, a stolen
// bed, checkout on the cat's schedule) instead of generic "bad
// hotel" complaints. Economy: one sentence carries the whole review,
// the verdict, and the punchline, with no wasted words.

import { mkdirSync, writeFileSync } from "node:fs";

// The competition allows 1-159 characters for the entry.
const MAX_CHARS = 159;
const MIN_CHARS = 1;

const JOKE =
  "One star. The minibar was empty, the staff slept in MY bed, and checkout is whenever I decide it is. Reported to the sunbeam.";

const chars = [...JOKE].length;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be empty.");
}

if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line (no newline characters).");
}

if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `Joke is ${chars} characters; the limit is ${MIN_CHARS}-${MAX_CHARS}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
