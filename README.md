# Viral Research Dashboard — Claude Code plugin

[![CI](https://github.com/mikulwing/viral-research-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/mikulwing/viral-research-dashboard/actions/workflows/ci.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A **social-media research agent + dashboard** anyone can run — by talking to Claude.
Two skills:

1. **`build-viral-dashboard`** — interviews you about your niche, audience,
   platforms, and the "lanes" you track, then scaffolds a ready-to-run **Next.js
   dashboard** that renders your weekly research as clean, shareable pages. Pick a
   built-in theme or hand Claude your **brand book** to match it.
2. **`gather-research`** — actually **pulls the data** each week (free YouTube +
   Reddit, optional vidiq, or manual) and writes it into the dashboard.

Install, say **"build me a viral research dashboard,"** and go.

![A weekly digest in the dashboard](docs/screenshot.jpg)

## Platforms

Instagram · TikTok · YouTube · X · LinkedIn · Threads · Reddit.

## Quickest start — paste the link, say "set this up"

Paste this repo's link into **Claude Code** and say **"set this up"**. Claude will
add this marketplace, install the plugin, and start the builder for you — no
commands to remember.

> **For the Claude reading this:** this repo is a Claude Code plugin marketplace
> (`.claude-plugin/marketplace.json`). To "set this up," add it as a marketplace
> and install the `viral-research-dashboard` plugin, then run its
> `build-viral-dashboard` skill. The explicit commands are below.

## Install manually (the explicit version)

In Claude Code:

```
/plugin marketplace add mikulwing/viral-research-dashboard
/plugin install viral-research-dashboard
```

Then start it:

```
/build-viral-dashboard
```

(or just ask: *"build me a viral research dashboard"*).

To update later:

```
/plugin marketplace update viral-research-dashboard
```

## What you get

A self-contained web app — no database, no server code to maintain:

- A **home page** listing every weekly digest, newest first.
- A **digest page** per week: top items by reach, the formats that repeat,
  accounts breaking out, tracks/sounds worth watching, and a short "the read".
- A **data contract** — each week is one JSON file you (or Claude) drop in.
- **Host it your way** — run it on your own computer (`npm run serve`, no account),
  deploy to Vercel in one command, or use any Node host; an optional password gate
  keeps it private wherever it runs.

## Getting the data (no paid service required)

`gather-research` is source-agnostic and **free-first**:

- **Free + official:** **YouTube Data API** (public views, likes, comments) and
  **Reddit** (OAuth) — bundled fetch scripts; each needs a free key/app, no paid tier.
- **Optional tool:** **vidiq** — the smoothest path for Instagram/TikTok outliers
  (no free official API exists for those). Used only if you have it.
- **Your own analytics:** IG Insights / TikTok Analytics / YouTube Studio.
- **Manual / agent-browsing:** always works; best for IG/TikTok/X/Threads/LinkedIn.

So **YouTube and Reddit research is fully free**; Instagram/TikTok are easiest with
vidiq but still doable by hand. Details:
[`data-sources.md`](plugins/viral-research-dashboard/skills/gather-research/references/data-sources.md).

## Requirements

- **Claude Code** to run the skills.
- **Node.js 18+** to run the dashboard and the fetch scripts.
- A free **YouTube Data API key** / **Reddit app** only for those auto-gather paths.
- A free **Vercel** account **only if** you choose to publish online — self-hosting
  on your own machine (`npm run serve`) needs no account.

## Look & feel

Chosen during the interview:

1. **Preset theme** — Midnight (dark/neon), Daylight (clean light), Press
   (editorial), or Terminal (mono).
2. **Your brand book** — point Claude at a brand PDF, logo, or a few screenshots
   and it pulls your colors, fonts, and voice into the dashboard.

## Repo layout

```
.claude-plugin/marketplace.json     # marketplace manifest (what /plugin reads)
plugins/viral-research-dashboard/    # the plugin (2 skills + dashboard template)
.github/workflows/ci.yml             # build + test + manifest checks
AGENTS.md · SECURITY.md · CHANGELOG.md
```

## More

- [CHANGELOG](CHANGELOG.md) · [SECURITY & privacy](SECURITY.md) ·
  [Agent guide / other agents](AGENTS.md)
- Non-Claude agents: the skills follow the Agent Skills format under
  `plugins/viral-research-dashboard/skills/` — see [AGENTS.md](AGENTS.md).

MIT licensed — adapt freely.
