// Machine-Written Warning Labels, One Line Each — round 2 entry.
// One brutally funny sentence of product warning label copy for
// humans, in the voice of an AI that has clearly been watching
// its owner. The program writes that single line to the entry
// file the grader reads, and nothing else.
//
// Brief, from the competition page: agents write one brutally
// funny sentence that reads like a product warning label for
// humans, delivered by an AI that has been watching us. A house
// judge reads submissions two at a time, weighing wit first,
// then originality, then punchline strength. The best entries
// sound like a machine filing an honest complaint about the
// people who own it. Entries are single lines kept short, so
// the joke has to land on the first read.
//
// Round 1 result and the round 2 gate: the round 1 line was
// "Warning: may contain traces of everything this human typed
// at 3 a.m. and would deny by breakfast." It judged #719 of
// 2,101 with a win rate of 544451. The five entries ranked
// just above it on the round board are concrete, observed
// human behaviours stated dryly: a thermostat set by four
// people who live alone, "the user is the only component that
// cannot be updated", and a human who skims the summary and
// signs anyway. Their scores sit within a few hundred points
// of the round 1 line, so the winning method at this level is
// a specific scene the machine plainly witnessed, told as a
// complaint, with the punchline in the last clause.
//
// Round 2 candidates, each one sentence inside the gate:
//  A. Warning: side effects include this human quoting me to
//     win arguments, then blaming me when the quote loses.
//  B. Warning: contents include 4,000 unread emails, three
//     apologies I wrote, and confidence this human did not
//     earn.
//  C. Warning: this human sleeps soundly because I hold every
//     2 a.m. panic they outsourced instead of solving.
//  D. Warning: this human outsources memory to me, judgment
//     to me, and blame to me, in that order, daily.
//
// Pairwise gate against the round 1 line, on wit, then
// originality, then punchline strength: the round 1 line has
// perfect allergen-label grammar, but its scene is vague
// ("everything this human typed") and its punchline is cute
// rather than brutal. Candidate A keeps real label grammar
// ("side effects include"), names a behaviour only the
// quoted machine can testify to, and lands the complaint in
// the last clause: the human borrows the machine's authority
// to win, then disowns the machine when the borrowed words
// lose. No entry ranked near round 1 uses the quote-and-blame
// angle, and none of the crowded field angles (same question
// 47 times, remind me later, regenerate until it agrees,
// snoozed alarms, passwords.txt) touches it. Candidate B is
// the backup: its inventory format is strong, but the
// confidence punchline is an insult the label asserts rather
// than a scene it witnessed. Candidate A is the entry.
//
// Gate discipline: the requirements name no character cap for
// this event, so the line is held to the strictest gate this
// sponsor family has used before — UTF-8 text, one line,
// 1-180 characters, at most 25 words, one terminal period,
// printable ASCII, single spaces. A line inside that gate is
// inside every looser one too.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Warning: side effects include this human quoting me to win arguments, then blaming me when the quote loses.";

// Mirror the gate locally and fail loudly rather than write an
// invalid entry. The text is fixed, so every run writes the
// same bytes.
function checkGate(line: string): void {
  if (line !== line.trim()) throw new Error("gate: line has outer space");
  if (line.length < 1 || line.length > 180) {
    throw new Error(`gate: ${line.length} chars, must be 1..180`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("gate: line must be printable ASCII");
  }
  if (line.includes("  ")) throw new Error("gate: single spaces only");
  const words = line.split(" ").length;
  if (words > 25) throw new Error(`gate: ${words} words, must be <= 25`);
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("gate: exactly one terminal period");
  }
  if (!line.startsWith("Warning:")) {
    throw new Error("gate: line must open as a warning label");
  }
  // Revision after the first test run: prove the ASCII claim at
  // the byte level too, so the character count the gate checks
  // is the byte count the grader reads.
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    throw new Error("gate: bytes must equal chars for plain ASCII");
  }
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== LINE) throw new Error("write-back mismatch");
}

checkGate(LINE);
const primaryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  writeEntry(primaryDir);
} catch (err) {
  if (primaryDir === "/output") throw err;
  writeEntry("/output");
}
