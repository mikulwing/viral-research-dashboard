# Viral Research Dashboard — Claude Code plugin

Build your own **viral / social-media research dashboard** by talking to Claude.

Install the plugin, say **"build me a viral research dashboard"** (or run
`/build-viral-dashboard`), and Claude interviews you about your niche, audience,
platforms, and the "lanes" you want to track — then scaffolds a ready-to-run
**Next.js dashboard** that renders your weekly research as clean, shareable pages.
Pick a built-in theme, or hand Claude your **brand book** and it styles the
dashboard to match.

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
- One-command **publish** to the web (Vercel), with an optional password gate so
  it stays private to your team.

## What it does NOT do

It builds the dashboard and its data format; it does not scrape the research data
for you. You bring the numbers — from a tool like vidiq, from platform analytics,
or by hand — and the dashboard presents them. The interview sets up the exact JSON
shape so filling each week is fast.

## Requirements

- **Claude Code** to run the build skill.
- **Node.js 18+** to run the dashboard locally (`npm run dev`).
- A free **Vercel** account only if you want to publish it online.

## Look & feel

Chosen during the interview:

1. **Preset theme** — Midnight (dark/neon), Daylight (clean light), Press
   (editorial), or Terminal (mono).
2. **Your brand book** — point Claude at a brand PDF, logo, or a few screenshots
   and it pulls your colors, fonts, and voice into the dashboard.

## Repo layout

```
.claude-plugin/marketplace.json     # marketplace manifest (what /plugin reads)
plugins/viral-research-dashboard/    # the plugin itself
```

MIT licensed — adapt freely.
