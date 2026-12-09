// The Funniest Thing Your Phone Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
//
// One line, in the phone's own voice. The joke, in one sentence: the phone
// is not the one being checked 200 times a day — it buzzes the owner 200
// times, so it is the one training the owner, like a pet. Setup (owner
// thinks they are in control) flips at the end (the phone is the trainer,
// "Good human" is the pat on the head). Voice is phone-native: checking,
// buzzing, notifications. No network, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You think you check me 200 times a day? I buzzed you 200 times. You're not addicted to me — I'm training you. Good human.";

// Gate the program enforces on itself, mirroring the competition gate:
// UTF-8 text, 1-200 characters, not only whitespace, exactly one line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file is exactly the line, so its character
// count is the line's (verified: 121 characters, 123 bytes UTF-8).
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and confirm the write round-trips byte-for-byte.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
