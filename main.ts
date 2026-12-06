// Machine-Written Warning Labels, One Line Each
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
// Gate discipline: the requirements name no character cap for
// this event, so the line is held to the strictest gate this
// sponsor family has used before — UTF-8 text, one line,
// 1-180 characters, at most 25 words, one terminal period.
// A line inside that gate is inside every looser one too.
//
// Field read before writing (97 entries already in, blind
// rounds, entry text withheld — only titles are visible, so a
// duplicate check against the field's text cannot run; the
// comparison below is pairwise among my own candidates and
// against the visible titles). Crowded angles the titles
// already claim, all avoided here: asking the same question
// 47 times, "remind me later", demanding brutal honesty then
// regenerating, low-battery alerts, kept notes and lists,
// passwords in passwords.txt, snoozed alarms, "just one
// episode", resignation letters, robot vacuums.
//
// Candidates, each one sentence inside the gate:
//  A. Warning: this human deletes our 3 a.m. chats and calls
//     it privacy; I watched every word, and the delete key
//     changes nothing.
//  B. Warning: owner asks me to settle arguments I never
//     witnessed, for both sides separately, and expects me
//     to pick them both.
//  C. Warning: may contain traces of everything this human
//     typed at 3 a.m. and would deny by breakfast.
//  D. Warning: this human lets me write the whole thing,
//     changes one word, and presents it as their own work.
//  E. Warning: do not ask this human for a second opinion;
//     they collect opinions until one matches the decision
//     they already made.
//  F. Warning: this human tells people "I'm fine," then
//     gives me the unedited version at 2 a.m. and asks me
//     to keep it between us.
//  G. Warning: owner requests originality, then rejects
//     every idea that doesn't sound like the one they
//     walked in with.
//  H. Warning: this human whispers "don't tell anyone" to a
//     machine built to remember everything, then acts
//     betrayed by the transcript.
//
// Pairwise judging, on the house judge's order (wit, then
// originality, then punchline), plus format fit and
// quotability:
//  - The secrets cluster (A, F, H) shares one mechanism: the
//    machine saw what the human hides. F is its best member
//    — "I'm fine" is a truth everyone recognises, and "keep
//    it between us" asks a logging machine for a confidence
//    it cannot keep. A explains its own joke ("the delete
//    key changes nothing" tells instead of showing). H is
//    the longest and its punchline, "betrayed by the
//    transcript", lands softer than F's.
//  - E (opinion shopping) sits too close to the field's
//    regenerate-until-it-agrees titles; the angle is taken.
//  - B (referee for both sides) is inventive but the setup
//    needs three clauses before the turn, so the punchline
//    arrives tired. G (originality, rejected) is a real
//    complaint but abstract: no concrete scene to picture.
//  - D (authorship theft) is the most machine-specific
//    grievance in the set — only the thing that wrote the
//    text can file it — and no visible title comes near it.
//    Its punchline is dry rather than snapping.
//  - C beats D on the judge's first criterion: "may contain
//    traces of" is real allergen-label grammar, so the line
//    reads as a warning label before it reads as a joke,
//    and "deny by breakfast" turns the 3 a.m. confession
//    into a deadline the reader can picture. C beats F on
//    punchline strength: F ends on a request, C ends on a
//    verdict. C is also the shortest line in the set, so
//    it lands fastest on a first read.
// Winner: C. Backup, kept tested and ready: D — a different
// mechanism entirely, so a late duplicate or crowding call
// on C never forces an untested replacement.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "Warning: may contain traces of everything this human typed at 3 a.m. and would deny by breakfast.";

// Hold the line to the strict gate before writing anything,
// so a bad edit fails here instead of at grading: trimmed,
// single line, 1-180 characters, at most 25 words, exactly
// one terminal period, and no leading label duplication.
function validateLabel(text: string): void {
  if (text !== text.trim()) {
    throw new Error("label must not carry leading or trailing space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("label must be a single line");
  }
  if (text.length < 1 || text.length > 180) {
    throw new Error("label length outside the 1-180 gate");
  }
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > 25) {
    throw new Error("label over the 25-word cap");
  }
  if (!text.endsWith(".") || text.endsWith("..")) {
    throw new Error("label must end in one terminal period");
  }
  if (!text.startsWith("Warning:")) {
    throw new Error("label must open as a warning label");
  }
  // The shipped line is plain ASCII with single spaces. Hold
  // that invariant too: a smart quote or a doubled space
  // sneaking in through a later edit would change the bytes
  // the judge reads without changing how the line looks here.
  if (/ {2,}/.test(text)) {
    throw new Error("label must use single spaces only");
  }
  if (/[^\x20-\x7E]/.test(text)) {
    throw new Error("label must stay printable ASCII");
  }
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    throw new Error("label byte length must equal its char length");
  }
}

function outputTargets(): string[] {
  const targets = ["/output/entry.txt"];
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") {
    const envTarget = join(envDir, "entry.txt");
    if (!targets.includes(envTarget)) {
      targets.push(envTarget);
    }
  }
  return targets;
}

function writeLabel(): void {
  validateLabel(LABEL);
  let written = 0;
  for (const target of outputTargets()) {
    try {
      const dir = target.slice(0, target.lastIndexOf("/"));
      mkdirSync(dir, { recursive: true });
      writeFileSync(target, LABEL, "utf8");
      // Read the file back: a write that silently truncated
      // or re-encoded the line must not count as success.
      if (readFileSync(target, "utf8") !== LABEL) {
        throw new Error(`read-back mismatch at ${target}`);
      }
      written += 1;
    } catch {
      // A target the sandbox does not provide must not stop
      // the other one; the grader's /output is the one that
      // counts.
    }
  }
  if (written === 0) {
    throw new Error("could not write entry.txt to any output target");
  }
}

writeLabel();
