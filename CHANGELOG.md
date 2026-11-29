# Changelog

## 0.6.1

- **Breakdown panel polish** — "Why it worked" now sits directly under the
  breakdown (above the screenshots) instead of at the bottom, and the
  **Watch Full Reel** link moved under the inline reel embed so it sits with the
  video it opens.

## 0.6.0

- **Breakdown panel overhaul** — the slide-out post panel now shows the reel
  **playing inline** (official Instagram / TikTok embed) in a **two-column**
  layout: reel on the left, data on the right, so you read the breakdown without
  scrolling past the video.
- **Three-row stat block** — name + followers + posted date, then
  views · likes · comments, then the outlier · breakout ratios, each with a
  **click-to-explain ⓘ popover** that shows the exact math
  (e.g. `543.9K ÷ 1.9K ≈ 279×`).
- **Posted date under Views** in the reel tables.
- **New theme preset: Twinkle** (navy + warm sand + slate) — a calmer, app-like
  dark theme alongside Midnight / Daylight / Press / Terminal.
- **Own-channel setup prompt** — the interview asks whether to feature your own
  account in the "OUR CHANNEL" snapshot and seeds `data/channel.json`.
- **Validator hardening** — warns on reels with 0/missing followers (which render
  "0 followers" and blank the breakout), and validates the new `outlierMedian`
  field. `outlierMedian` (the account's median used for the outlier) is now part
  of the data contract so the popover can show its math.

## 0.5.0

- **Hosting choice at setup** — the interview now asks how you want to host the
  dashboard instead of assuming Vercel: run it on your **own computer**
  (`npm run serve` — builds + serves at localhost, no account), deploy to
  **Vercel** (`npm run deploy`), or use **any Node host** (VPS, Docker, Render,
  Railway, Fly, Netlify). The build skill hands you the steps for your choice.
- **`npm run serve`** — one command to validate, build, and self-host locally.
- **Host-agnostic auth** — the password gate works on every path above; template
  README, `.env.local.example`, and the privacy question reworded accordingly,
  with a note that pure static-file hosts can't run the gate.


## 0.4.0

- **Tests** — dependency-free `node --test` suite (data-contract validation + gather-
  script smoke tests); `npm test`.
- **CI** — GitHub Actions: build the dashboard template, run tests, syntax-check scripts.
- **Own-channel fetch** — `scripts/fetch-channel-youtube.mjs` (`npm run gather:channel`)
  fills `data/channel.json` from your own YouTube channel (free).
- **Configurable section labels** — `soundsLabel` / `soundsNoun` in `site.json` so the
  "Tracks & sounds" section fits non-music niches.
- **Empty-week note** — the digest page explains when nothing clears the 100K floor.
- **Favicon**, `SECURITY.md`, `AGENTS.md` (cross-agent install), and docs polish.

## 0.3.0

- **Browser gathering** — free Instagram/TikTok (and LinkedIn/X/Threads) path that
  reads public posts in the agent's browser; no vidiq required
  (`gather-research/references/browser-gathering.md`).
- Fetch scripts now ship **inside the dashboard** (`scripts/`) with
  `npm run gather:youtube` / `gather:reddit`; scripts auto-load `.env.local`.
- Express interview option; consolidated `.env.local.example`.

## 0.2.0

- **`gather-research` skill** — pulls weekly data and writes the digest JSON. Free via
  YouTube Data API and Reddit (OAuth app); vidiq optional; manual fallback.
- Platforms expanded to Instagram, TikTok, YouTube, X, LinkedIn, Threads, Reddit.

## 0.1.0

- Initial release — `build-viral-dashboard` skill: interview → static Next.js
  dashboard, themed by preset or brand book. Published as a Claude Code plugin
  marketplace.
