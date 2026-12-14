import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Taste of home: named dish plus the one concrete trick (lacy eggs first,
// sugar pinch, starchy noodle water) that makes it taste like mum's.
const dish = "Mum's tomato egg noodles:";
const trick =
  "fry the eggs first in smoking oil till lacy-edged, then simmer tomatoes " +
  "with a pinch of sugar and the starchy noodle water";
const finish = "— steam, gloss, home.";
const entry = `${dish} ${trick} ${finish}`;

// Structural checks: dish named before the trick, trick is concrete,
// and the line ends on the home note rather than a list.
const ordered = ["noodles", "fry", "sugar", "home"];
let cursor = -1;
for (const word of ordered) {
  const at = entry.indexOf(word);
  if (at <= cursor) throw new Error(`gate: ${word} missing or out of order`);
  cursor = at;
}
for (const word of ["tomato", "egg", "noodle water"])
  if (!entry.includes(word)) throw new Error(`gate: missing ${word}`);
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
if (entry.length < 1 || entry.length > 200)
  throw new Error(`gate: ${entry.length} chars outside 1-200`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`wrote ${entry.length} chars to ${out}`);
