# Fair Santa — fair, conflict-free assignment for teams

**Problem.** Every team eventually has to pair people up under constraints:
Secret Santa without partners drawing each other, onboarding buddies who are
not on the new hire's own team, interviewers who must not interview their own
referral or last round's candidate, mentors who should not be re-matched with
last year's mentee. Done in a spreadsheet, this is slow, easy to get wrong,
and impossible to audit afterwards: one forbidden pair or one person assigned
twice quietly ruins trust in the whole draw.

**Solution.** Fair Santa is a tiny, dependency-free web page that does the
constrained assignment correctly and proves it:

- **Exclusion-aware draw** — a randomized backtracking derangement. Nobody is
  assigned to themselves, every receiver is assigned exactly once, and every
  excluded pair (partners, same team, prior pairing, referral conflict) is
  respected in both directions. If the constraints make a valid assignment
  impossible, it says so immediately instead of looping forever or silently
  breaking a rule.
- **Exact budget split** — integer-cent shares that always sum to the total
  (e.g. 100.00 across 3 people is 33.34 / 33.33 / 33.33, never 99.99).
- **Reveal codes** — a short deterministic code per pair, so an assignment can
  be re-checked later against the organizer's summary.
- **Private by design** — everything runs in the browser. No account, no
  server, no upload: names never leave the page. That matters when the list
  is a candidate pipeline or a new-hire cohort.

## Why this fits the Recruiting Challenge — honestly

Fair Santa was built as a Secret Santa tool, and it is submitted as what it
is. The reason it belongs in a recruiting challenge is that the hard part of
both problems is identical: **fair assignment under conflict-of-interest
constraints, with an auditable result and no sensitive names on a server.**

| Recruiting / people-ops task | What Fair Santa already does |
| --- | --- |
| Assign interviewers avoiding conflicts (referrer, same team, previous round) | Exclusion pairs are hard constraints, enforced both ways |
| Pair new hires with onboarding buddies outside their team | Same exclusion mechanism, one pair per line |
| Rotate mentors without repeating last year's match | Last year's pairs go in as exclusions |
| Split a team/recruiting-event budget fairly | Cent-exact shares that sum to the total |
| Show the assignment was not rigged after the fact | Deterministic reveal code per pair + copyable organizer summary |
| Keep candidate/cohort names off third-party servers | 100% client-side; nothing is transmitted or stored |

What it is **not**: it is not an ATS, it does not score or rank candidates,
it does not send email, and the organizer sees the full assignment list (there
is no per-person private delivery yet). Those are stated plainly so the entry
can be judged on what actually ships.

## Try it in one minute

Open `index.html` in any browser (or serve the folder:
`python3 -m http.server`). The page is pre-filled with six names and one
exclusion — press **Draw pairs**. Then try the failure case: three people
where one person excludes both others. You get a clear "No valid draw
exists" message, not a hang and not a broken rule.

## Verify it yourself

```sh
node test.js
```

The test suite runs 500 randomized draws over 8 people with exclusions and
asserts, on every draw: each receiver assigned exactly once, no self-draw,
no excluded pair in either direction. It also checks the negative controls
(fewer than 3 people, duplicate names, and an impossible constraint set all
throw), the exact budget split (100.00 / 3 sums to exactly 10000 cents), and
reveal-code determinism.

## Impact

A people-ops or recruiting coordinator goes from spreadsheet roulette to a
draw that is correct by construction, explainable to anyone who asks "was
this fair?", and safe for sensitive name lists because nothing leaves the
browser. The whole tool is three small files with zero dependencies, so it
can be audited in minutes and self-hosted anywhere.

## Risk assessment / honest limits

- **Reveal codes are a consistency check, not cryptography.** The code is a
  deterministic hash of the pair; anyone with the names can recompute it. It
  detects accidental changes, it does not prove the draw was unrigged
  against a determined organizer.
- **Exclusions are symmetric.** Excluding A–B blocks both A→B and B→A. That
  is right for partners/conflicts, but one-directional rules ("A may mentor
  B, not vice versa") are not supported yet.
- **Randomized, not provably uniform.** The backtracking search shuffles
  order and candidates, so draws vary run to run, but no claim is made that
  every valid assignment is equally likely.
- **Scale.** Backtracking is exponential in the worst case; it is designed
  for team/cohort-sized lists (tens of people), not thousands. Impossible or
  near-impossible constraint sets on large lists can be slow before failing.
- **Name matching is exact.** "Ana" and "ana" are different people, and an
  exclusion naming someone not in the participant list is silently inert —
  check spelling before drawing.
- **No private delivery.** The organizer sees all pairs; distributing them
  discreetly is still a human step.

Built for **Hack the Halls** (DevSpot, Dec 2026 – Jan 2027), Recruiting
Challenge. MIT license.
