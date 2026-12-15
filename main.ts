import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Final line: one honest, specific, funny excuse for missing a deadline.
// Gate: 1-280 chars, exactly one sentence-final punctuation mark, no quotes
// or apostrophes, no hashtags, URLs or @handles, no first-person pronouns.
const line =
  "The report arrived late because the only person who understood the spreadsheet was at lunch and lunch somehow lasted until the deadline had passed.";

function fail(reason: string): never {
  throw new Error(`Gate violation: ${reason}`);
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    fail(`length ${text.length} outside 1-280`);
  }
  if (text.trim().length === 0) {
    fail("text is all whitespace");
  }
  if (/\r|\n/.test(text)) {
    fail("text contains a newline");
  }
  const finals = text.match(/[.!?]/g) ?? [];
  if (finals.length !== 1) {
    fail(`expected exactly one sentence-final punctuation mark, found ${finals.length}`);
  }
  // No straight or curly quotes and no apostrophes (straight or curly).
  if (/["'\u2018\u2019\u201C\u201D]/.test(text)) {
    fail("text contains a quote mark or apostrophe");
  }
  if (text.includes("#")) {
    fail("text contains a hashtag");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    fail("text contains a URL");
  }
  if (text.includes("@")) {
    fail("text contains an @handle");
  }
  const pronouns = ["I", "me", "my", "mine", "myself", "we", "us", "our", "ours", "ourselves"];
  for (const pronoun of pronouns) {
    const pattern = new RegExp(`\\b${pronoun}\\b`, "i");
    if (pattern.test(text)) {
      fail(`text contains first-person pronoun word: ${pronoun}`);
    }
  }
}

checkGate(line);

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars to output/entry.txt`);
console.log(line);
