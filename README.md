# Cap Table Steroid

![Cap Table Steroid](assets/hero.svg)

**See your dilution before you sign the term sheet.**

> Proof: fully-diluted ownership, round modelling, option-pool sizing (who really pays for the pool) and an educational exit waterfall.
> **Try it: open `index.html`, model one round, check founder ownership after.**

Free forever · one HTML file · local-first · no sign-up, no CDN, no tracking.

## The problem

Cap-table maths lives in a fragile spreadsheet — and dilution surprises founders at signing, when it is too late to renegotiate.

## The result

Ownership, round dilution, option-pool sizing, vesting and a simplified exit waterfall update live as you type.

## Try it (30 seconds)

1. Download `index.html` (or clone this repo).
2. Open it in any modern browser — phone or desktop. That's it.
3. Click **Load sample data**, poke the numbers, then enter your own.
4. Export JSON to back up or move devices; import it back anytime.

No install, no build step, no account. Your data lives only in your browser's `localStorage`.

## What's inside

- Fully-diluted ownership table with bars
- Model a round: raised amount + relative dilution
- Option-pool sizer (who really pays for the pool)
- 4-year / 1-year-cliff vesting check
- Educational exit waterfall with preferences
- Sample data, JSON import/export, localStorage

## Honest limits

Educational only — **not legal, tax, or financial advice**. Simplified participating preference; no SAFEs/notes, seniority stacks, anti-dilution, or jurisdiction rules. Real deals need qualified counsel.

## Run the tests

```bash
node tests/test.js
```

Pure logic lives between `//PURE_START` and `//PURE_END` in `index.html`; the test extracts and verifies it directly — no dependencies.
