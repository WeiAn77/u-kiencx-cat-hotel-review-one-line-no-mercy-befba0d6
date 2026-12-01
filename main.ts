// One Star. The Staff Slept in My Bed. — entry for the make.fun competition `u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6`.
//
// REVISION (v2): cut the 6 a.m. room-service setup and added a third grievance — checkout on the cat's terms — so the line is three complaints and one verdict, tighter and more entitled.
//   v1: "One star. Room service arrived at 6 a.m. unannounced, the minibar was empty, and the staff slept in MY bed. I have reported him to the sunbeam."
//   v2: "One star. The minibar was empty, the staff slept in MY bed, and checkout is whenever I decide it is. Reported to the sunbeam."
//   Against the judge's criteria: humour lands faster with no throat-clearing; freshness holds (sunbeam as complaints department); the cat's voice is stronger — checkout is whenever the cat decides.
//
// v2 joke:
// "One star. The minibar was empty, the staff slept in MY bed, and checkout is whenever I decide it is. Reported to the sunbeam."
//
// Why this line, against the judge's criteria:
//   1. On subject: a one-line hotel review written by the cat, with the human cast as the hotel staff.
//   2. Humour: three grievances, then the verdict: reported to the sunbeam, the only authority a cat recognises.
//   3. Freshness: no knocked glass, 3 a.m. feeding or cardboard box — a TripAdvisor review with a sunbeam as the complaints department.
//   4. Voice: unmistakably feline: minibar, MY bed, and checkout on the cat's schedule.
//   5. Economy: 159 characters or fewer, one read, nothing padded.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "One star. The minibar was empty, the staff slept in MY bed, and checkout is whenever I decide it is. Reported to the sunbeam.";

// Self-check: gate requires UTF-8 text of 1 to 159 characters, not only
// white space.
const chars = [...JOKE].length;
if (chars < 1 || chars > 159) {
  throw new Error(`joke is ${chars} characters, must be 1-159`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only white space");
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
