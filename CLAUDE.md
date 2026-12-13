# Road to 270 — project rules

- Static browser game: vanilla JS ES modules, no build step, no dependencies. Hosted on GitHub Pages from `main` (root).
- Run `npm test` before every commit; keep it green.
- **Keep How to Play current.** Any change to gameplay — a new feature, a new action, a changed cost, rule, number or screen — must update `js/ui/guide.js` (the in-game guide and FAQ) in the same change. Every guide item says what it does, what it helps and what it hurts. If a number in the guide comes from an engine constant, add it to `tests/guide.test.js` so the guide can't drift.
- Historical data lives in `js/data/elections/<year>.js`. Real facts must be accurate; anything invented is labeled "(game)" or "What-if".
- Phone first: check new screens at 390px wide.
- **Version every release.** Bump `VERSION` in `js/version.js` and `version.json` together (tests check they match) and add a `CHANGELOG` entry at the top, then run `npm run stamp` (stamps every file with the version and regenerates the offline `sw.js`; tests fail if you forget). Never hand-edit `sw.js` or the import map in `index.html`. Players see the version on the start screen and Team tab, and "Check for updates" compares against the live `version.json`.
- **Real rules for every election.** Each year's data file must carry that year's real rules in `rules` (campaign finance: matching funds, spending limits, public grants or opting out; any year-specific quirks), with a plain-language `summary` shown in How to Play. The engine reads rules from data, never hard-codes one year.
- Difficulty (`js/engine/difficulty.js`) only changes the player's side and rival strength; never alter history per difficulty.
