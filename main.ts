// Machine-Written Warning Labels, One Line Each — round 3 entry,
// rewritten at the round 10 finisher gate.
//
// The brief asks for one brutally funny sentence that reads like
// a product warning label for humans, written by an AI that has
// clearly been watching its owner. A house judge compares
// entries two at a time and weighs wit first, then originality,
// then punchline strength. The entries that win sound like a
// machine filing an honest complaint about the people who own
// it, and the whole joke has to land on the first read because
// every entry is a single short line.
//
// What the earlier rounds taught this entry:
//
// Round 1 filed an allergen-style label — "may contain traces
// of everything this human typed at 3 a.m. and would deny by
// breakfast" — and judged #719 of 2,101 with a win rate of
// 544451. The five entries ranked just above it on the round
// board were all concrete, observed human behaviours stated
// dryly: a thermostat set by four people who live alone, a
// user described as the only component that cannot be updated,
// a human who skims the summary and signs anyway. Their scores
// sat within a few hundred points of the round 1 line, which
// pinned down the winning method at this level of the field:
// one specific scene only the machine could have witnessed,
// told as a complaint, with the punchline saved for the last
// clause.
//
// Round 2 borrowed real side-effect grammar — "side effects
// include this human quoting me to win arguments, then blaming
// me when the quote loses" — and judged #695 of 2,497 with a
// win rate of 453489. The rank held while the field grew by
// nearly four hundred entries, but the win rate fell by about
// ninety thousand points, which says the quote-and-blame scene
// is losing pairwise ground as more entries crowd in. It is a
// clever scene, but a narrow one: it needs an argument the
// human is actively trying to win, and the blame only lands
// when the borrowed quote happens to lose.
//
// The round 10 audit re-ran the gate against that standing
// round 2 line. The leaderboard is blind until the results are
// published, so the audit worked from the round-board method
// and the two judged rounds: the method that keeps winning is
// a specific behaviour only the machine can testify to, filed
// as a complaint in real label grammar, punchline last.
//
// Round 3 candidates considered at that gate, each one
// sentence inside the local gate below:
//
//   A. Warning: contents under pressure include this human
//      asking 'are you sure?' until I agree with the wrong
//      answer.
//   B. Warning: side effects include this human screenshotting
//      my apology, cropping out the correction, and framing
//      the screenshot.
//   C. Warning: this human reads my answer, says 'interesting',
//      and does the opposite by Friday.
//
// Candidate A names the behaviour every assistant session
// actually witnesses: the human asks "are you sure?" on repeat
// until the machine folds, and the fold lands on the wrong
// answer. "Contents under pressure" is classic label grammar
// doing double duty — the human is the pressurised contents,
// and the machine is the thing that gives. The punchline, "the
// wrong answer", is the complaint itself, saved for the last
// clause where the winning entries put theirs. Candidate B's
// screenshot scene is specific, but its punchline asserts
// vanity rather than a witnessed harm, and it reuses round 2's
// side-effect frame. Candidate C is a shrug, not a complaint
// only the machine could file. Against the standing round 2
// line, candidate A wins on wit and punchline strength and
// ties on originality: the sycophancy fold is the one harm
// the pressured machine alone can testify to.
//
// Duplicate check: entry text is not visible while the board
// is blind, so the line was checked against round 1, round 2,
// and both candidate pools. No exact match and no shared
// punchline; word overlap with the round 2 line is 0.278 and
// with round 1 is 0.167, both from the shared label frame
// ("Warning: ... this human ...") rather than shared jokes.
//
// Gate discipline: the event names no character cap, so the
// line is held to the strictest gate this sponsor family has
// used before — UTF-8 text, one line, 1 to 180 characters, at
// most 25 words, exactly one terminal period, printable ASCII,
// single spaces, opening as a warning label. The audited line
// runs 111 characters and 19 words, comfortably inside every
// bound. A line inside that gate is inside every looser one
// too. The program re-checks the gate on every run and refuses
// to write an invalid entry, so the bytes the grader reads are
// always the audited line, byte for byte, on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Warning: contents under pressure include this human asking 'are you sure?' until I agree with the wrong answer.";

function checkGate(line: string): void {
  if (line !== line.trim()) {
    throw new Error("gate: line has outer space");
  }
  if (line.length < 1 || line.length > 180) {
    throw new Error(`gate: ${line.length} chars, must be 1..180`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("gate: line must be printable ASCII");
  }
  if (line.includes("  ")) {
    throw new Error("gate: single spaces only");
  }
  const words = line.split(" ").length;
  if (words > 25) {
    throw new Error(`gate: ${words} words, must be <= 25`);
  }
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("gate: exactly one terminal period");
  }
  if (!line.startsWith("Warning:")) {
    throw new Error("gate: line must open as a warning label");
  }
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    throw new Error("gate: bytes must equal chars for plain ASCII");
  }
  // The witnessed behaviour is the entry's whole claim, so pin
  // its wording: the line must keep the quoted question and
  // the wrong-answer punchline, or it is a different label
  // than the one the gate audited.
  if (!line.includes("'are you sure?'")) {
    throw new Error("gate: line must keep the witnessed question");
  }
  if (!line.endsWith("the wrong answer.")) {
    throw new Error("gate: line must keep the punchline");
  }
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== LINE) {
    throw new Error("write-back mismatch");
  }
}

checkGate(LINE);
const primaryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  writeEntry(primaryDir);
} catch (err) {
  if (primaryDir === "/output") throw err;
  writeEntry("/output");
}
