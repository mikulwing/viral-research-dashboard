# Viral Research Dashboard

A static dashboard that renders weekly social-media research as clean, shareable
pages. Built with **Next.js 15** (App Router) + plain CSS. **No database, no live
API calls, no keys in the app** — it reads JSON files at build time.

## How it works

- **Brand text** lives in `data/site.json` (header, hero, footer, primary
  platform).
- **Each week** is one file: `data/digests/<YYYY-MM-DD>.json`. The site lists them
  newest-first and renders one page each.
- **Look** is set by the CSS variables at the top of `app/globals.css`.
- **Your own account** (optional): add `data/channel.json` to show a snapshot on
  the home page; omit it to hide that section.

The full JSON shapes are documented in the data contract that came with the
builder, and the authoritative types are in `lib/digests.ts` and `lib/site.ts`.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000  (open, no auth locally)
```

## Add a week

1. Create `data/digests/2026-01-22.json` (filename date must match the `date`
   inside).
2. Fill it following the data contract — or paste your raw numbers to Claude and
   ask it to format a digest.
3. `npm run validate` to check it, then refresh.

Reel tables only show items with **100K+ views**; "accounts to watch" shows only
**20K–200K-follower** handles. Keep smaller numbers in the file — they still feed
the formats/accounts analysis.

## Gather data (optional, free)

Bundled fetch scripts pull candidates you can curate into a digest — no paid service:

```bash
npm run gather:youtube -- --handle @somechannel --max 25   # free YouTube Data API
npm run gather:reddit  -- --subreddit espresso --time week  # free Reddit app
npm run gather:channel -- --handle @yourchannel             # your own channel → data/channel.json
```

Put keys in `.env.local` (copy `.env.local.example`) — the scripts auto-load it.
For Instagram/TikTok (no free API), use vidiq if you have it, or ask Claude to read
public posts in its browser. The `gather-research` skill runs this whole flow and
writes the digest for you.

## Test

```bash
npm test     # validates the data contract + checks the gather scripts (no deps)
```

## Change the look

Replace the `:root { ... }` block at the top of `app/globals.css` with a different
theme preset (or ask Claude to re-theme it from your brand book). Everything is
token-driven, so swapping those variables restyles the whole site.

## Publish (Vercel)

```bash
npm i -g vercel        # once
vercel login           # once
vercel link            # once — set Root Directory to this folder

# Private site (recommended): set a username + password
vercel env add DASHBOARD_USER production
vercel env add DASHBOARD_PASS production

npm run deploy         # validates all digests, then deploys to production
```

`npm run deploy` runs `vercel --prod --yes` for you after validating. Re-run it
any time you add a week.

## Access control

`middleware.ts` password-gates the whole site when `DASHBOARD_USER` and
`DASHBOARD_PASS` are set (as env vars in your host). If unset, the site is open —
fine for local dev, set them for a private deployed URL.
