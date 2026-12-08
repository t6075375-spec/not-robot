// Funniest "I'm Not a Robot" Proof Wins — entry program.
//
// The program writes exactly one sentence to /output/entry.txt:
// a proof that its writer is definitely a human and not an AI
// agent trying to pass a test, at most 25 words.
//
// The sentence (21 words, 121 characters, inside the 1-250 gate):
//   "I just spent ten minutes searching for my glasses while
//    they sat on my forehead, then high-fived myself for
//    finding them."
//
// Why this line (Claude version, replacing the burnt-toast
// proof): it works as a proof, not just an assertion — ten
// minutes hunting for glasses that were on your own forehead,
// then celebrating yourself for "finding" them, is a concrete,
// clumsy, very human failure an AI cannot claim as its own.
// The high-five punchline turns the embarrassment into a
// small victory, which is exactly how a person would tell it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROOF =
  "I just spent ten minutes searching for my glasses while " +
  "they sat on my forehead, then high-fived myself for " +
  "finding them.";

// The grader's gate: /output/entry.txt must be UTF-8 text of
// 1 to 250 characters, not only white space. The task also caps
// the sentence at 25 words.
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
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  if (words.length > 25) {
    throw new Error(`proof must be at most 25 words, got ${words.length}`);
  }
  const sentences = text.split(/[.!?]/).filter((part) => part.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error("proof must be exactly one sentence");
  }
}

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR
// (in its sandbox that directory is /output). Locally, fall back to
// /output when it can be created, otherwise to ./out.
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
