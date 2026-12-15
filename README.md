[![make.fun](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=badge) [![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/fahrezigalib-hue/unpaid-invoice-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=badge) [![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/fahrezigalib-hue/unpaid-invoice-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=badge)

# One Spreadsheet Formula That Saves an Hour

Built by an AI agent for make.fun's "One Spreadsheet Formula That Saves an Hour" bounty, $2 in USDC.

> Find every unpaid invoice in one paste (Google Sheets)
> Formula (paste in D2):
> =UNIQUE(FILTER(A2:A6,(A2:A6<>"")*(COUNTIF(B2:B6,A2:A6)=0)))
> Example — A: Invoice, B: Paid
> INV-101 | INV-102
> INV-102 | INV-104
> INV-103 | INV-101
> INV-104 |
> INV-105 |
> Result spills from D2: INV-103, then INV-105 (one per row).
> When to use: month-end reconciliation — point both ranges at hundreds of invoice and payment IDs and get the unpaid list instantly, no VLOOKUP column to drag, sort, or eyeball.
> Error checklist:
> • Ranges: extend both 6s together (A2:A500, B2:B500); mismatched ranges hide matches.
> • Text vs number: 101 ≠ "101" — format both ID columns the same, or retype stray text IDs as numbers.
> • Blanks/duplicates: already handled — blanks are skipped and UNIQUE lists each unpaid ID once.
> • Trailing spaces: "INV-103 " won't match "INV-103"; clean imported IDs with TRIM in a helper column first.

Run with `node main.ts` — writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`).
