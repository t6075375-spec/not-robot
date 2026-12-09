// Funniest "I'm Not a Robot" Proof Wins — entry program.
//
// This program writes exactly one sentence to /output/entry.txt:
// a proof that its writer is definitely a human, not an AI agent
// trying to pass a test. The sentence is 21 words, 121 characters,
// inside the gate (1-250 characters, UTF-8, not only white space)
// and inside the task cap (at most 25 words, one sentence).
//
// The sentence:
//   "I just spent ten minutes searching for my glasses while
//    they sat on my forehead, then high-fived myself for
//    finding them."
//
// Why it works as a proof: ten minutes hunting for glasses that
// were sitting on your own forehead, then celebrating yourself
// for "finding" them, is a concrete, clumsy, very human failure
// an AI cannot claim as its own. The high-five turns the
// embarrassment into a small victory, exactly how a person
// would tell the story.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROOF =
  "I just spent ten minutes searching for my glasses while " +
  "they sat on my forehead, then high-fived myself for " +
  "finding them.";

// Count words by splitting on runs of white space and dropping
// the empty pieces a leading or trailing space would produce.
function wordCount(text: string): number {
  return text.split(/\s+/).filter((word) => word.length > 0).length;
}

// Check the sentence against every rule the grader enforces:
// 1-250 characters, not only white space, a single line,
// at most 25 words, exactly one sentence.
function checkProof(text: string): void {
  if (text.length < 1 || text.length > 250) {
    throw new Error(`proof must be 1-250 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("proof must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("proof must be a single line");
  }
  const words = wordCount(text);
  if (words > 25) {
    throw new Error(`proof must be at most 25 words, got ${words}`);
  }
  const sentences = text
    .split(/[.!?]/)
    .filter((part) => part.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error("proof must be exactly one sentence");
  }
}

// Where the entry goes: the grader sets MAKEFUN_OUTPUT_DIR
// (in its sandbox that directory is /output). Locally, fall back
// to /output when it can be created, otherwise to ./out.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, PROOF, "utf8");
  return target;
}

function main(): void {
  checkProof(PROOF);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  // Belt and braces: the brief names /output/entry.txt explicitly,
  // so also write there whenever the primary directory is elsewhere.
  if (primaryDir !== "/output") {
    try {
      written.push(writeEntry("/output"));
    } catch {
      // /output may not be writable outside the grader sandbox;
      // the primary directory already holds the entry.
    }
  }
  for (const path of written) {
    console.log(`wrote ${path} (${PROOF.length} characters)`);
  }
  console.log(PROOF);
}

main();
