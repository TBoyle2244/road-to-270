# Presidential Campaign Game — Design (approved 2026-12-12)

Working title: **Road to 270** (rename any time).

## Intent
A browser game where you run for president from the earliest stage (exploratory / "invisible primary") through primaries, convention, and general election night, set in real historical cycles with the real candidates and real events of that year. Outcomes can diverge from history. Same family as Tanner's other games (Gridiron GM, Hardwood GM, Bandstand Star): HTML/JS on GitHub Pages, playable on iPhone/iPad Safari.

## Goals
- Pick any cycle 1972–2024 (modern primary era), pick a party.
- Play as **either** a real candidate from that year's field **or** a custom candidate you create, who joins the real field.
- Five phases: Invisible primary → Primaries (debates + real state calendar with that year's delegate rules) → Convention (contested if no majority; VP pick from real shortlist) → General election (time/ad money across electoral map, debates, real dated events) → Election night (states fill in).
- AI rivals are the real people with ratings (money, charisma, ideology, regional base, organization) and play to win, not to replay history.

## Non-goals (for v1)
- Pre-1972 convention-era elections (possible later separate mode).
- Down-ballot races, real-time multiplayer.

## Anti-goals
- Players being able to change the outcome only by luck, or not at all. Choices must matter.
- Historical facts presented wrong (dates, candidates, results in the reference data).

## Constraints
- Single static site, no server, no paid accounts; works offline once loaded; saves in browser storage.
- Data authored per election as data files Claude researches; Tanner spot-checks (no PFR-style export exists).

## Approaches
1. **One complete year first, engine generic** (picked): build the engine against one fully-researched cycle (1976 or 1980), then add cycles as data files. Proves the fun before the big data effort.
2. All cycles shallow at once: broad but thin, likely to feel generic everywhere.
3. Real-candidate-only replay: simpler, but drops the custom-candidate mode Tanner wants.

## Left to the builder
Exact rating formulas, UI layout, art style, polling/momentum model, which first test year (default 1976).
