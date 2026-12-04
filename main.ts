import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Competition gate for "Wallet Horoscopes for Next Week":
// single line, 1-140 characters, at most 20 words, at most 2 sentences.
const MIN_CHARS = 1;
const MAX_CHARS = 140;
const MAX_WORDS = 20;
const MAX_SENTENCES = 2;

// Output location: absolute-by-default, overridable for local testing.
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILENAME = "entry.txt";
const OUTPUT_MODE = 0o644;

const ENTRY: string =
  "Wallet, Friday you will approve a stranger for unlimited access; Sunday you will call that stranger a lesson again.";

/**
 * Validates that the wallet horoscope satisfies the competition gate:
 * single-line plain UTF-8 text, 1-140 characters, non-empty, at most 20 words,
 * and at most 2 sentences.
 */
function validateEntry(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry must not be empty or whitespace-only.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line with no line breaks or trailing newline.");
  }
  const charCount = [...text].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(`Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}.`);
  }
  const wordCount = trimmed.split(/\s+/).length;
  if (wordCount > MAX_WORDS) {
    throw new Error(`Entry must be at most ${MAX_WORDS} words, got ${wordCount}.`);
  }
  const sentenceCount = countSentences(trimmed);
  if (sentenceCount > MAX_SENTENCES) {
    throw new Error(`Entry must be at most ${MAX_SENTENCES} sentences, got ${sentenceCount}.`);
  }
}

/**
 * Counts sentences by splitting on terminal punctuation (. ! ?) and counting
 * the non-empty fragments. A single trailing terminal is not double-counted.
 */
function countSentences(text: string): number {
  return text
    .split(/[.!?]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0).length;
}

/**
 * Resolves the output directory, preferring $MAKEFUN_OUTPUT_DIR when it is set
 * to a non-empty value and falling back to /output otherwise.
 */
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : DEFAULT_OUTPUT_DIR;
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, OUTPUT_FILENAME);
  writeFileSync(outputPath, ENTRY, { encoding: "utf8", mode: OUTPUT_MODE });
  chmodSync(outputPath, OUTPUT_MODE);
}

main();
