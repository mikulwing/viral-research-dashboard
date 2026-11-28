# Viral Research Dashboard (plugin)

Build your own **viral / social-media research dashboard** by talking to Claude.

Install this plugin, then say **"build me a viral research dashboard"** (or run
`/build-viral-dashboard`). Claude interviews you about what you want to track —
your niche, audience, platforms, and the "lanes" you want to watch — then
scaffolds a ready-to-run **Next.js dashboard** that renders your weekly research
as clean, shareable pages. Pick a built-in look, or hand Claude your **brand
book** and it will theme the dashboard to match.

## What you get

A self-contained web app (no database, no server code to maintain):

- A **home page** listing every weekly digest, newest first.
- A **digest page** per week: top reels/videos by reach, the formats that
  repeat, accounts breaking out, tracks/sounds worth watching, and a short
  "the read" takeaway.
- A **data contract** — each week is one JSON file you (or Claude) drop in. The
  site renders whatever's there.
- One-command **publish** to the web (Vercel), with an optional password gate so
  it stays private to your team.

## What it does NOT do

It builds the dashboard and its data format; it does not scrape or pull the
research data for you. You bring the numbers — from a tool like vidiq, from
platform analytics, or by hand — and the dashboard presents them. The interview
sets up the exact JSON shape so filling each week is fast.

## Requirements

- **Claude Code** to run the build skill.
- **Node.js 18+** to run the dashboard locally (`npm run dev`).
- A free **Vercel** account only if you want to publish it online.

## Look & feel

Two ways to style it, chosen during the interview:

1. **Preset theme** — pick from a few ready-made looks (dark/neon, clean light,
   editorial, terminal).
2. **Your brand book** — point Claude at a brand PDF, logo, or a few screenshots
   and it pulls your colors, fonts, and voice into the dashboard.

---

Made with the `build-viral-dashboard` skill. MIT licensed — adapt freely.
