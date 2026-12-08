import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line memecoin pitch: name plus pitch in one sentence, at most 160 characters.
const ENTRY =
  "SNOOZE ($SNZ) is the anti-hustle coin: it mints only while you ignore your portfolio, so the laziest holders get rich first.";
const MAX = 160;

function validate(s: string): void {
  if (!s.trim()) throw new Error("entry must not be blank");
  if ([...s].length > MAX) throw new Error(`entry too long: ${[...s].length} > ${MAX}`);
  if (s.includes("\n")) throw new Error("entry must be one line");
  if ((s.match(/[.!?]/g) ?? []).length !== 1 || !s.endsWith("."))
    throw new Error("entry must be exactly one sentence");
  if (!/SNOOZE/.test(s) || !/coin/i.test(s)) throw new Error("entry must name the coin and pitch it");
}

function selfTest(): void {
  const bad = ["", "   ", "x".repeat(MAX + 1), "SNOOZE coin\ntwo lines.", "SNOOZE coin without end", "SNOOZE coin. Two sentences."];
  for (const b of bad) {
    let threw = false;
    try {
      validate(b);
    } catch {
      threw = true;
    }
    if (!threw) throw new Error(`self-test failed: invalid entry accepted: ${JSON.stringify(b)}`);
  }
  validate(ENTRY);
}

selfTest();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const path = join(dir, "entry.txt");
writeFileSync(path, ENTRY, "utf8");
const back = readFileSync(path, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
