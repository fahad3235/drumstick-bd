# Drumstick BD — সজনে

Offline, bilingual (English / বাংলা) field guide to drumstick / moringa — সজনে (sajna, *Moringa oleifera*) — in Bangladesh. Built as MUSE Project Factory run **#733** (2026-12-24, 14:00 slot).

**Live site:** https://fahad3235.github.io/drumstick-bd/
**Repository:** https://github.com/fahad3235/drumstick-bd

## Problem

Sajna advice in Bangladesh mixes two different trees and three different yield figures. Seasonal sajna (*M. oleifera*, one fruiting a year) is easily confused with year-round lajna (*M. stenopetala*) and with the baromasi BARI Drumstick-1; published per-tree yields span 27–38 kg (year-round type) and 45–62 kg (seasonal type) in a 2020 study, 60–100 kg in an older BAU-cited figure, and "up to 150 kg" for a large tree in press reporting. Leaves and pods are also nutritionally opposite foods, yet are often quoted as one. This app puts the verified figures in one offline page, labels every card with its source, and keeps disagreeing numbers apart instead of silently averaging or picking one. It makes no medicine claims.

## Features

1. **Guide** — 8 source-labelled fact cards: identity (10–12 m drought-resistant tree, 20–45 cm three-sided pods, January–February flowering); the two Bangladeshi kinds (seasonal sajna vs year-round lajna, BAU SEAVEG 2014, lean periods March–May and August–October); BARI Drumstick-1 (National Seed Board approved baromasi, fruit most of the year except roughly December–February, 3–6 harvests, ~1,450 fruits on a five-year-old tree as reported, plant Falgun–Jaishtha); the yield disagreement kept apart (45–62 vs 27–38 vs 60–100 vs up to 150 kg/tree); reported strongholds (Rajshahi 321 ha / 3,755 t in 2024–25; Khulna–Bagerhat–Satkhira–Narail 338 → 602 ha, 8,227 t — district figures, no invented national total); growing basics (sandy loam, no water stagnation, 80 × 80 cm pits, confirm doses with the Upazila agriculture office); leaves-vs-pods nutrition with the USDA/IFCT difference shown; kitchen uses and dated, non-live price reports.
2. **Types & varieties** — 8 searchable/filterable cards (seasonal sajna, BARI Drumstick-1, lajna, year-round local type, ODC-3 flagged "reported, verify locally", homestead cutting tree, leaf/leaf-powder use, and PKM-1 clearly labelled an Indian-bred variety with no verified Bangladeshi release) with favourites persisted in localStorage and an empty state.
3. **Planner** — bearing trees + type (seasonal 45–62 or year-round 27–38 kg/tree/year, 2020 study) + your price per kg → pod and income ranges, with the older 60–100 kg/tree figure shown separately, never averaged. A land helper converts decimal/shatak (1 decimal = 40.4686 m²) at 3 × 3, 4 × 4 or 5 × 5 m square spacing into how many trees fit.
4. **Nutrition** — raw leaves or raw pods, grams → 9 scaled nutrients from the USDA FoodData Central per-100 g tables (leaves lead on protein/calcium/iron, pods on vitamin C), with India's differing IFCT 2017 leaf values noted apart.
5. **Harvest log** — validated localStorage log (real dates, no future dates, kg above 0, pods/leaves, note ≤ 200 characters), running total, JSON export, strict JSON import (every entry re-validated), and typed-DELETE erase.
6. **Quiz** — 8 bilingual questions with persisted best score.

English/বাংলা toggle throughout, with Bengali digits in বাংলা mode. Zero network requests; everything runs from the static files.

## Stack

- Plain HTML/CSS/JavaScript, no build step, no dependencies.
- `js/core.js` — pure data + logic (facts, types, nutrients, planner, validation, quiz); runs in the browser and in Node for tests.
- `js/app.js` — DOM rendering and localStorage state.
- `tests/run-tests.js` — Node unit tests. `tests/smoke.mjs` — headless-Chromium smoke test (CDP) at 1280 px and 390 px.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/drumstick-bd.git
cd drumstick-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Testing

```sh
node tests/run-tests.js   # 17 unit tests
node tests/smoke.mjs      # 48 headless-Chromium checks (needs a Playwright chromium_headless_shell in ~/.cache/ms-playwright)
```

See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables, no API keys, no secrets. No network calls at runtime.

## Deployment

Static site; deployed on GitHub Pages from the `main` branch root. Any static host works — upload the folder as-is.

## Limitations

- District production/area figures are DAE figures as reported in the press for 2024–25, not an official national total; none is claimed.
- BARI Drumstick-1 fruit counts and practice details come from press reporting of BARI guidance, not a BARI publication read directly; confirm current fertiliser doses with your Upazila agriculture office.
- ODC-3 and PKM-1 have no verified Bangladeshi release record found by this project and are labelled as such.
- Prices shown are dated reports, never live market prices; the planner uses the price you enter and shows gross value before costs.
- Nutrition values are USDA raw-food tables; cooked dishes differ. Food information only — not medical advice, and no disease claim is made.
- Log, favourites, language and quiz best live only in your browser's localStorage; export the log JSON to move it.

## Status

PUBLISHED_AND_VERIFIED — run #733, 2026-12-24. 17/17 unit tests and 48/48 headless-Chromium smoke checks passed (1280 px + 390 px, 0 page errors, 0 network requests).
