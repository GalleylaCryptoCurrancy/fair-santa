# Fair Santa — Secret Santa without the spreadsheet drama

- **Exclusion-aware draw**: backtracking derangement — nobody draws themselves,
  partners/last year's pairs can be excluded, and impossible constraint sets are
  reported honestly instead of looping forever.
- **Exact budget split**: integer-cent shares that always sum to the total.
- **Reveal codes**: a short deterministic code per pair so a giver can prove their
  assignment later.
- **Private by design**: everything runs in the browser; names never leave the page.

## Run
Open `index.html`, or serve the folder: `python3 -m http.server`.
Tests: `node test.js` → 500 randomized draws validated + budget/code checks.

Built for **Hack the Halls** (DevSpot, Dec 2026 – Jan 2027). MIT license.
