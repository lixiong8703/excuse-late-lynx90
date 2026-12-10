// Funniest One-Line Excuse for Being Late
// Competition: u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab
// Entry: a program that writes one excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Zero dependencies, zero network, deterministic.
//
// CHAMPION LINE (102 chars, 17 words, 102 bytes — measured by script):
//   I got here on time, but the elevator demanded two-factor authentication
//   and texted the code to itself.
// Pure ASCII, so characters equal bytes (102): on an exact tie the smaller
// text places first, and 102 bytes is on the small side of a 200-char field.
//
// Angle: tech / commute. The setup is mundane (arrived on time, elevator,
// two-factor authentication) and the turn is withheld to the last word:
// the code's recipient is the machine demanding it. No traffic, alarm or
// cat — the three routes the judge brief explicitly penalises.
//
// ELIMINATION TOURNAMENT (14 tech/commute candidates, judge brief order:
// 1 on-subject excuse, 2 actually funny, 3 unexpected turn, 4 tight
// wording, 5 worth repeating):
//   R1: elevator-2FA > subway-Wi-Fi, driver-waiting > train-time-zones,
//       car-T&Cs > laptop-update, battery-lying > pillow-face-unlock,
//       Maps-bakery > smartwatch-arrived, doorbell-stranger > nav-U-turn,
//       calendar-couch > alarm-business-days.
//   R2: elevator-2FA > doorbell-stranger (punch in last three words),
//       driver-waiting > car-T&Cs, battery-lying > Maps-bakery,
//       calendar-couch bye.
//   SF: elevator-2FA > calendar-couch (one breath vs three clauses),
//       driver-waiting > battery-lying (scene beats complaint).
//   Final: elevator-2FA > driver-waiting — the wave is guessable once
//       "also waiting" lands; "itself" is not, and 102 bytes wins ties.
// Runners-up: driver also waiting for a ride; e-bike battery lying since 80%.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I got here on time, but the elevator demanded two-factor authentication and texted the code to itself.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-200 characters,
// not only whitespace, single line. Fail loudly instead of writing a bad entry.
function verifyEntry(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry must be 1-200 characters, got ${charCount}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

verifyEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
