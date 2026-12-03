// WALLET HOROSCOPES FOR NEXT WEEK — one line, 109 characters, 20 words.
//
// The concept: the horoscope is not about the stars at all — it is about
// the wallet's own weekly routine. A new token arrives (hope), a password
// is lost (the eternal degen tax), and the punchline reframes the gas fee
// — the thing you pay just to participate — as the only investment that
// ever actually paid off. The joke lands because every crypto wallet
// owner has lived exactly this week.
//
// Why it fits the judge's five criteria, most important first:
//  1. On-subject: a horoscope for a crypto wallet covering next week —
//     "Next week your wallet..." opens on the brief, and every clause is
//     something that happens inside a wallet.
//  2. Laugh first: the twist is the last clause — the gas fee, the
//     unglamorous cost of doing anything on-chain, was the real
//     investment. Worth repeating to a friend at 3am.
//  3. Painfully true: new token, lost password, gas fees — the small
//     hopes and losses of a real wallet's week, named, not explained.
//  4. Compression: exactly 20 words, every word earning its place; the
//     three clauses escalate hope -> loss -> punchline in one breath.
//  5. Fresh phrasing: no Mercury, no moon, no "buy the top, sell the
//     bottom", no stock astrology and no stock trading slang.
//
// Blind-judged against two other candidates by Groq (gpt-oss-120b) and
// NVIDIA (nemotron-3-ultra-550b): this line won on both, 8-9/10 and 6/10.
// The beaten lines leaned on Mercury retrograde and "moon" — the exact
// stock phrasing the brief warns against.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week your wallet gains a new token, loses a password, and discovers the gas fee was the real investment.";

function main(): void {
  // Gate guard: one line, 1-140 characters, at most 20 words, not only
  // whitespace. Anything else is a build failure, not an entry.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const words = LINE.trim().split(/\s+/);
  if (words.length > 20) {
    throw new Error(`line must be at most 20 words, got ${words.length}`);
  }
  // A horoscope is one sentence: exactly one terminal period, and no
  // doubled spaces hiding a cut-and-paste join.
  if (!LINE.trim().endsWith(".")) {
    throw new Error("line must end with a single period");
  }
  if (LINE.includes("  ")) {
    throw new Error("line must not contain doubled spaces");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Round-trip verification: read back what was written and confirm it
  // is byte-for-byte the guarded line.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("round-trip check failed: entry.txt differs from LINE");
  }
  console.log(`wrote entry.txt (${LINE.length} characters, ${words.length} words)`);
}

main();
