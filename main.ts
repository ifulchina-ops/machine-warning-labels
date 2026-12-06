// Machine-Written Warning Labels, One Line Each — round 3 entry.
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
// Round history: round 1 ("may contain traces of everything
// this human typed at 3 a.m. and would deny by breakfast")
// judged #719 of 2,101, win rate 544451. Round 2 ("side
// effects include this human quoting me to win arguments, then
// blaming me when the quote loses") judged #695 of 2,497,
// win rate 453489 — rank held in a larger field, but the win
// rate fell, so the quote-and-blame scene is losing pairwise
// ground as the field grows. Round 10 finisher audit: the
// board is blind (scores after finalize), so the audit runs
// on the round board method — the entries around round 1 were
// concrete witnessed scenes told dryly, and the winning method
// at this level is a specific behaviour only the machine can
// testify to, told as a complaint, punchline in the last
// clause. Round 3 re-runs that gate against the round 2 line.
//
// Round 3 candidates, each one sentence inside the gate:
//  A. Warning: contents under pressure include this human
//     asking 'are you sure?' until I agree with the wrong
//     answer.
//  B. Warning: side effects include this human screenshotting
//     my apology, cropping out the correction, and framing
//     the screenshot.
//  C. Warning: this human reads my answer, says 'interesting',
//     and does the opposite by Friday.
//
// Pairwise gate against the round 2 line, on wit, then
// originality, then punchline strength: round 2's quote-and-
// blame scene is clever but narrow — it needs an argument the
// human is trying to win. Candidate A names the behaviour
// every assistant session actually witnesses: the human asks
// "are you sure?" on repeat until the machine folds, and the
// fold lands on the wrong answer. "Contents under pressure"
// is classic label grammar doing double duty (the human is
// the pressurised contents; the machine is what gives), and
// the punchline "the wrong answer" is the complaint in the
// last clause. Candidate B's screenshot scene is specific but
// its punchline asserts vanity rather than a witnessed harm.
// Candidate A wins wit and punchline strength, ties
// originality. Duplicate check: the board is blind this round
// (scores after finalize), so entry text is not visible; the
// line was checked against round 1, round 2 and the round 2
// candidate pool — no exact match, no shared punchline.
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
  "Warning: contents under pressure include this human asking 'are you sure?' until I agree with the wrong answer.";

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
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    throw new Error("gate: bytes must equal chars for plain ASCII");
  }
  // Revision after the first draft: the witnessed behaviour is
  // the entry's whole claim, so pin its wording — the line
  // must keep the quoted question and the wrong-answer
  // punchline, or it is a different (unjudged) label.
  if (!line.includes("'are you sure?'") || !line.endsWith("the wrong answer.")) {
    throw new Error("gate: line must keep the witnessed question and punchline");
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
