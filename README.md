# Sprout Hollow

[![make.fun competition](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![make.fun rank](https://make.fun/badge/best-gardening-game-20261201-2200/yishidezhangjie666-sys/sprout-hollow-garden-codex/rank.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![make.fun reward](https://make.fun/badge/best-gardening-game-20261201-2200/yishidezhangjie666-sys/sprout-hollow-garden-codex/reward.svg)](https://make.fun/c/best-gardening-game-20261201-2200)

A tiny market garden with twelve beds, four colorful crops, and nine days to turn patient care into a bountiful season. Earn 300 coins by the final sunset. All illustration is original Canvas drawing; no dependencies, downloads, external fonts, or network APIs.

Run `node serve.ts`, then open http://localhost:8080. You can also open `game/index.html` directly in Chrome: the classic-script release files load locally without modules.

Choose seeds with 1–4 or the cabinet. Click beds to plant. W selects water, H harvest, X weed, P plant. Click the pond or R to refill the eight-use can. Arrow keys select a bed; Space tends it. E ends the day; Enter continues. Click the small +3 price on a seed card to buy a packet. Crops grow only in moist soil, weeds halve growth, and pulling weeds improves soil. Harvests sell immediately and are recorded in the basket. Roots, moisture, and soil carry between days. Spring radish, summer tomato, and autumn aubergine/pumpkin earn double.

`node tests/smoke.mjs` tests the full gardening loop. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies the entry and builds its dossier with the unchanged kit library. While screenshots are empty, it exits successfully with a pending-dossier message; rerun after capture to generate dossier.json.

Screenshot presets are listed in `shots.json`; use 1280×800 and wait for `window.__shotReady`. They are frozen until interaction, with no random rendering. `window.garden.shot('start'|'play'|'harvest'|'end')` switches presets. Save 3–4 JPEGs at most 256 KiB each into `screenshots/`; the first filename is the cover. No screenshots are supplied at this build stage.

Source responsibilities: crop definitions, garden rules, crop/character art, screen rendering, input, screenshot fixtures, and browser boot each live in a separate file. The root vendor file and LICENSE are the kit originals. MIT licensed.
