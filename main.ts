// Cat's Out-of-Office entry.
// The cat left in charge while its human is on vacation files the only
// status report it considers professional, and defers all email until
// the human returns to react to both deliveries.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "He's on vacation, so I've left a dead mouse on the doormat as my status report; your email can wait until he gets home and screams about both.";

// Gate: entry.txt must be 1 to 200 characters. Fail loudly rather than
// ship an invalid line if the wording above is ever lengthened.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line is ${line.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
