# Changelog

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
