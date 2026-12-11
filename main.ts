// Entry for make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7
// "Restart Required to Update: The Honest One-Line Popup"
// Node 22 stdlib only. Reads entry.txt beside this script and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), enforcing the
// gate: UTF-8 text, 1 to 199 characters, not only whitespace.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
// Strip only a trailing newline so the entry's own wording is never altered.
const raw = readFileSync(join(scriptDir, "entry.txt"), "utf8");
const entry = raw.replace(/\r?\n$/, "");

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`Gate failed: entry is ${entry.length} characters, must be 1-199.`);
}
if (!/\S/.test(entry)) {
  throw new Error("Gate failed: entry is only whitespace.");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Gate failed: entry must be a single line.");
}
const wordCount = entry.trim().split(/\s+/).length;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Round-trip check: what was written must be byte-identical to the entry.
const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  throw new Error("Gate failed: written output does not match entry.txt.");
}
console.log(`Wrote ${entry.length} characters, ${wordCount} words to ${outPath}`);
