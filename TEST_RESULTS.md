# Test results — Drumstick BD (run #733, 2026-12-24)

## Unit tests — `node tests/run-tests.js`

17/17 passed: 8 bilingual sourced facts; identity facts; yield disagreement kept apart (45–62 / 27–38 / 60–100 / 150); no medicine claims; 8 types incl. lajna, ODC-3 verify-locally and PKM-1 not-a-BD-release warnings; planner seasonal (10 trees @ Tk 80 → 450–620 kg, Tk 36,000–49,600, older figure 600–1,000 kg apart); planner year-round (4 trees @ Tk 100 → 108–152 kg); planner rejects bad input; trees-fit (33 decimal @ 5 m → 1,335.46 m², 53 trees) and its rejections; nutrition leaves 100 g (protein 9.4 g, calcium 185 mg); nutrition pods 250 g scaling (vitamin C 352.5 mg); nutrition rejections; date validation (incl. future and 2026-02-30); entry validation; quiz shape/scoring; Bengali digits.

One test-side repair during development: the lajna assertion checked the note for "stenopetala" when the species name is in the card title; test fixed, app unchanged.

## Headless-Chromium smoke — `node tests/smoke.mjs`

48/48 passed (24 checks × 1280 px and 390 px): title; 6 tabs; 8 fact cards; সজনে visible; no horizontal overflow; 8 type cards; search; empty state; favourite persisted; favourites filter; planner calculation and older-figure separation; planner invalid input rejected; trees-fit; nutrition calculation; log empty state, add, future-date rejection, typed-DELETE erase; 8 quiz questions; বাংলা toggle and persistence; 0 page errors; 0 network requests.
