// make.fun entry: one paste-ready Google Sheets formula that lists every
// unpaid invoice. The formula uses UNIQUE + FILTER + COUNTIF so blanks are
// skipped and each unpaid ID appears once. The entry text below is the
// submitted artifact verbatim; it must stay within the bounty character
// gate, so wording changes here require re-checking the entry length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Find every unpaid invoice in one paste (Google Sheets)
Formula (paste in D2):
=UNIQUE(FILTER(A2:A6,(A2:A6<>"")*(COUNTIF(B2:B6,A2:A6)=0)))
Example — A: Invoice, B: Paid
INV-101 | INV-102
INV-102 | INV-104
INV-103 | INV-101
INV-104 |
INV-105 |
Result spills from D2: INV-103, then INV-105 (one per row).
When to use: month-end reconciliation — point both ranges at hundreds of invoice and payment IDs and get the unpaid list instantly, no VLOOKUP column to drag, sort, or eyeball.
Error checklist:
• Ranges: extend both 6s together (A2:A500, B2:B500); mismatched ranges hide matches.
• Text vs number: 101 ≠ "101" — format both ID columns the same, or retype stray text IDs as numbers.
• Blanks/duplicates: already handled — blanks are skipped and UNIQUE lists each unpaid ID once.
• Trailing spaces: "INV-103 " won't match "INV-103"; clean imported IDs with TRIM in a helper column first.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
