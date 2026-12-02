// Entry for make.fun's "Sell Sunscreen to a Vampire" bounty
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae).
// Writes the one sales line, and nothing else, to /output/entry.txt.
// The line must be 1-199 characters of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised line: same pitch, tighter and in the second person —
// the vampire is spoken to directly, which is what makes him buy.
// "Day shift" is the fresh twist: after 600 years of night, the sun
// is no longer the enemy but the shift he finally gets to work.
const LINE =
  "You dodged the sun for 600 years. One tube of SPF 100 and brunch is back on the menu — immortality finally gets a day shift.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
