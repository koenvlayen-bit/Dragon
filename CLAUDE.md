# Eternal Hoard — project handover

Read this first. It is everything a new session needs to carry on where the last one stopped.

## What this is

A browser RPG by Koen (Belgium). You play the last dragon in Aurendal, a world frozen for three hundred years.
Koen writes in Dutch: answer in Dutch, keep it short and direct. Game text itself is English.

- Live: https://eternalhoard.be (GitHub Pages from this repo, branch `main`, file `CNAME`)
  - `/` = the original text game ("Eternal Hoard – A Dragon's Tale", formerly The Dragon Saga), `index.html` at the root, with `sw.js`, `manifest.json`, icons, and its art in `/art` (dragon bodies `d-<color>-<horns>.webp`, `tail-*.webp`, `hide-*.webp`, `egg.webp`).
  - `/next/` = the new RPG, subtitle "The Dragon Saga". This is where all current work happens.
- Domain: registered at Vimexx, DNS points at GitHub Pages (custom template, A records + `www` CNAME). HTTPS enforced in repo Settings → Pages.

## Layout

```
src-next/        source of /next/ (edit here, never edit next/index.html by hand)
  sil.js data.js fx.js engine.js story.js chapter2.js chapter3.js battle.js ui.js   (build order)
  style.css  build.sh  tests/play.py
next/index.html  BUILT single file (output of build.sh) — commit it
next/art/        all art for /next/ as <CODE>.webp (+ <CODE>.mp4 for video)
docs/prompts/    Gemini prompt checklists (HTML) and prompt lists
docs/tools/make_images.py   runs a prompt list through the Gemini API, saves <CODE>.png
docs/worlds/     the three world concepts from the start (Aurendal was chosen)
```

Build: `bash src-next/build.sh` → concatenates into `next/index.html` and syntax-checks with node. Must print `syntax ok`.
Test locally: `python3 -m http.server 8090` from the repo root, then `python3 src-next/tests/play.py <seed> [--ch2|--start2|--start3|--shots]` (Playwright bot that plays to the end; prints JSON with errors). Run several seeds after every change.
Deploy: commit and push to `main`. Commits end with the attribution lines the session asks for.

## The game

- Engine: seasons with a few flights each, map of places, warmth radius around the lair, hope / dread / wild, gold hoard, lair upgrades, dragon stages (Hatchling → Whelp → Young dragon).
- Battles (battle.js): heat resource, claw / breath (by element) / tail (by tail type) / guard (by hide) / roar, enemy intents and statuses, dawn timer, `breakAt` (duel ends at a % of health), "Offer your fire" redemption.
- Scenes (`SCENES` in story/chapter files): `{ bg, who, place, title, text | pages:[{bg, who, title, text, next}], choices, card }`.
  Choices: `{ t, h, req, hide, fx, out, img, who, go, fight:{enc,win,lose}, ask:true, reply:[...], refund }`. Most fields may be functions of state `s`.
- Saga mode (chapters 1 and 2 done, chapter 3 still old style):
  - `PARTS1` / `PARTS2`: one Part per season, full-screen title card (`showCard`). A scene with `card:{...}` shows a card before it opens (Part IV of ch2).
  - Saga battles: `ENCOUNTERS.<id>.beats = [{ id, when(B,s), img, who, kicker, title, text, choices:[{ t, h, end:'win', fx, log, act(B) }], guard }]` — story moments mid-fight. `guard:<foe index>` keeps that foe alive until the beat fired.
  - Evenings at the spring: `TALKS1` / `TALKS2` + scenes `talk_<id>`; shown in the lair, cost no flight, set flags that unlock beats.
- The hatching (creation): 7 steps in `CSTEPS` (scales, horns, hide, tail, breath, first feeling, name). Live dragon with breathing animation and element particles; close-ups of hide/tail from `/art/`, breath close-ups `B1`–`B4` (not made yet, fallbacks in place).
- Chapters:
  1. The Thaw (Emberveld) — Edda, Ser Aldric, Old Gnash, Snikkit, Mirelle, Aurelia, the Grinder.
  2. The Grey Hold — Vexar (your brother, frost dragon), Lord Harrow, Ysolde Marr, the siege, the bell tower.
  3. The Gilded Debt (Veyrmark) — the Ledger, Oriel Vance, Madam Selk, Brother Quill, Brakka, vaults, the Auditor. Ends with the Covenant tablet (teaser for chapter 4).

## Art pipeline

Koen makes every image in Gemini from prompts Claude writes, and sends them named by code (e.g. `D17.jpg`).
- Codes: `A*` backgrounds, `C*` chapter 1, `D*` chapter 2, `E*` chapter 3, `P*`/`Q` portraits, `V*` enemies, `B1–B4` breath close-ups.
- Scenes: crop to 16:9, resize 960×540, save `next/art/<CODE>.webp` (quality 80). Backgrounds A*: 1600×900. Map A12: 3:2, 1600×1067. Portraits: square 320×320.
- Enemies (V*): cut out with `rembg` (`isnet-general-use`), crop to bbox, max 900px, webp.
- Video: ffmpeg `-vf scale=960:-2 -c:v libx264 -preset veryfast -crf 27 -an -movflags +faststart`, plus a webp poster; add the code to `ART_VIDEO` in fx.js and clear its `AMBIENT` entry.
- After new art: bump `ART_V` in data.js (cache-busting), rebuild, push.
- fx.js: `ART_FALLBACK` (missing code → existing image), `AMBIENT` (particles per image: snow ash embers fire steam mist dust smoke glint + glow/glowv/glowy/glowb).
- Prompt style line (cold chapters): "Dark fantasy digital painting, painterly realism, dramatic cinematic lighting, rich detail, cold blue-grey palette with warm ember-orange accents, same style as a high-end fantasy RPG concept art. No text, no letters, no watermark, no frame, no border. Wide 16:9 cinematic scene, calm darker lower third." Chapter 3 uses "warm gold and ochre palette with cool deep shadows". The player's dragon is never drawn in full in scene art (only a claw, shadow or wings), so it fits every colour.

## Status (5 Dec 2026)

All scene art for chapters 1–3 is in. Videos in: C01, C01b, C12, C15, C31, D04.

Open:
- Saga-mode chapter 2 art: D36–D47 (prompts in `docs/prompts/saga-ch2.html` / `saga-ch2-prompts.txt`). Fallbacks in place.
- Breath close-ups B1–B4 (+ optional video loops). Prompts in `docs/prompts/breath-B1-B4.txt`; style: extreme close-up of jaws breathing the element, dark charcoal scales, pure black background, square 1:1.
- Optional videos for D17, D23, D25, C45, C48 (image-to-video, "slow 6-second cinematic loop, keep style and composition").
- Optional: 16 idle videos of the dragon bodies (one per colour × horns) for the hatching; show with `mix-blend-mode:lighten` to lose the black background.
- Feedback from testers (Dec 2026): hatching should be richer and more alive — first version done, continue there.
- Chapter 3 in saga mode (Parts, beats in the vault fights and the Great Vault, fireside talks).
- Later: chapter 4 (Covenant), offline/PWA for /next/, Android app (TWA).
- Known: the bot can wander on postponed events; it skips scenes it chose "Not now" on.
