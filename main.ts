// The Headline From Crypto's Last Day
// u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// Writes one newspaper headline, one line, to <outDir>/entry.txt.
// Grounded in real 5 Dec 2026 news: on 4 Dec 2026 Bitcoin crashed below
// $50,000 for the first time since August 2024, driven by quantum-computing
// security fears after a US government advisory, with more than $1 billion
// in leveraged positions liquidated in a day and BTC down over 60% from
// its ~$126,000 all-time high.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO'S LAST DAY: BITCOIN CRASHES BELOW $50,000 AS QUANTUM FEARS WIPE OUT $1 BILLION";

// The sealed scorer counts characters of the UTF-8 text in entry.txt.
const MAX_CHARS = 200;

function validateGate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `Gate violation: headline must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Gate violation: headline must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error(
      "Gate violation: headline must not start or end with whitespace",
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate violation: headline must be a single line");
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes !== text.length) {
    console.warn(
      `Note: headline is ${text.length} chars but ${bytes} UTF-8 bytes`,
    );
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  validateGate(HEADLINE);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, HEADLINE, "utf8");
  // Read back and confirm the file on disk is byte-for-byte the headline.
  const written = readFileSync(outPath, "utf8");
  if (written !== HEADLINE) {
    throw new Error(
      `Round-trip mismatch: file content differs from headline (${written.length} chars written)`,
    );
  }
  console.log(`Wrote ${HEADLINE.length}-character headline to ${outPath}`);
}

main();
