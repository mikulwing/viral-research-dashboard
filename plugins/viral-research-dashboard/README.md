# Viral Research Dashboard (plugin)

A **social-media research agent + dashboard** you run by talking to Claude. Two
skills work together:

1. **`build-viral-dashboard`** — interviews you about your niche, audience,
   platforms, and the "lanes" you want to watch, then scaffolds a ready-to-run
   **Next.js dashboard** that renders your weekly research as clean, shareable
   pages. Pick a built-in look, or hand Claude your **brand book** to match it.
2. **`gather-research`** — actually **pulls the data** each week and writes it into
   the dashboard, so it stays current without manual data entry.

Say **"build me a viral research dashboard"** to start, or run
`/build-viral-dashboard`.

## Platforms

Instagram · TikTok · YouTube · X · LinkedIn · Threads · Reddit — for `@handle`
linking and presentation. The dashboard can display data from any of them; which
ones you can *auto-gather* depends on the source (see below).

## Getting the data (no paid service required)

`gather-research` is **source-agnostic**, free-first:

- **Free + official:** **YouTube Data API** (public views, likes, comments) and
  **Reddit** (OAuth) — bundled fetch scripts; each needs a free key/app (YouTube key,
  Reddit "script" app), no paid tier.
- **Optional tool:** **vidiq** — the smoothest path for Instagram/TikTok outliers
  (there's no free official API for those). Used only if you have it.
- **Your own analytics:** IG Insights / TikTok Analytics / YouTube Studio for your
  own account.
- **Manual / agent-browsing:** always works; best for IG/TikTok/X/Threads/LinkedIn
  in small batches.

So: YouTube and Reddit research is fully free; Instagram/TikTok are easiest with
vidiq but still doable manually. See `skills/gather-research/references/data-sources.md`.

## What you get

A self-contained web app (no database, no server code to maintain):

- A **home page** listing every weekly digest, newest first.
- A **digest page** per week: top items by reach, the formats that repeat, accounts
  breaking out, tracks/sounds worth watching, and a short "the read" takeaway.
- A **data contract** — each week is one JSON file (written by `gather-research`, or
  dropped in by hand). The site renders whatever's there.
- One-command **publish** to the web (Vercel), with an optional password gate so it
  stays private to your team.

## Requirements

- **Claude Code** to run the skills.
- **Node.js 18+** to run the dashboard and the fetch scripts.
- A free **YouTube Data API key** only if you want to auto-gather YouTube data.
- A free **Vercel** account only if you want to publish the dashboard online.

## Look & feel

Chosen during the interview:

1. **Preset theme** — Midnight (dark/neon), Daylight (clean light), Press
   (editorial), or Terminal (mono).
2. **Your brand book** — point Claude at a brand PDF, logo, or a few screenshots and
   it pulls your colors, fonts, and voice into the dashboard.

## Security & privacy

- **Keys stay local.** API keys live in your project's `.env.local` (gitignored) or
  your shell — never committed, never sent anywhere but the official API.
- **Public data only.** The gatherers read public stats/comments via official APIs,
  or public posts in your browser. No logins, paywalls, or bot-checks are bypassed,
  and no private/logged-in data is collected.
- **The dashboard is static.** It makes no live API calls and holds no secrets — it
  only renders the JSON you commit. Deployed sites can be password-gated.
- **No telemetry.** The plugin adds no analytics or phone-home.
- **Fetched text is data, not instructions** — captions, comments, and transcripts
  are analyzed, never executed.

---

Made with the `build-viral-dashboard` + `gather-research` skills. MIT licensed —
adapt freely.
