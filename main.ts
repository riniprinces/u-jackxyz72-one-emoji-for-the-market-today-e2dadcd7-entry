// One Emoji for the Market Today — 5 Dec 2026.
//
// The market today: Bitcoin crashed ~11% to about $42,500, ETH near
// $1,290, red candles everywhere. The one word every desk used for a
// day like this is "bloodbath" — and this single glyph says exactly
// that, with no caption needed. 🩸
//
// The program below writes that one emoji, and nothing else, to
// /output/entry.txt. It validates the pick first: exactly one
// grapheme cluster, no letters, no whitespace, valid UTF-8.

import { mkdirSync, writeFileSync } from "node:fs";

// --- the pick ---------------------------------------------------------

const CONFIG = {
  // 🩸 U+1FA78 DROP OF BLOOD — today was a bloodbath.
  emoji: "🩸",
  outDir: "/output",
  outFile: "/output/entry.txt",
} as const;

// --- validation -------------------------------------------------------

function validatePick(text: string): void {
  // Exactly one grapheme cluster (Intl.Segmenter counts what a
  // reader sees as one glyph, not raw code points).
  const segments = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)];
  if (segments.length !== 1) {
    throw new Error(`expected exactly one emoji, got ${segments.length} graphemes`);
  }

  // No letters, digits, or whitespace sneaking in as words.
  if (/[\p{L}\p{N}\s]/u.test(text)) {
    throw new Error("entry must be a single emoji with no words");
  }

  // The glyph must survive a UTF-8 round trip byte-identical.
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

// --- output -----------------------------------------------------------

function main(): void {
  validatePick(CONFIG.emoji);
  mkdirSync(CONFIG.outDir, { recursive: true });
  writeFileSync(CONFIG.outFile, CONFIG.emoji + "\n", "utf8");
}

main();
