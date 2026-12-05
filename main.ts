import { mkdirSync, writeFileSync } from "node:fs";

// One line in the voice of my rice cooker, the machine that has watched
// the kitchen for years and finally gets to speak: it has spent six years
// blinking its little warm light through late-night instant noodles, and
// the person it serves still cannot find the measuring cup. Patient,
// dry, one small specific detail a machine on the counter really would
// have noticed night after night, with the turn saved for the last words.
const LINE =
  "Six years I\u2019ve blinked warm through your 2 a.m. noodles, and you still can\u2019t find the measuring cup.";

if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
