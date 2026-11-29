#!/usr/bin/env node
// Validate every digest JSON, then (unless --validate-only) deploy to Vercel prod.
// Usage:
//   npm run validate   -> checks only
//   npm run serve      -> checks, builds, and serves locally (no Vercel/account)
//   npm run deploy     -> checks, then `vercel --prod --yes`
// Hosting is your choice — Vercel is just the one-command path. To self-host,
// use `npm run serve` (own machine) or `npm run build && npm start` (any Node host).
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = path.resolve(new URL("..", import.meta.url).pathname);
const DIGEST_DIR = path.join(ROOT, "data", "digests");

const REQUIRED = ["date", "source", "window", "rankBy", "lanes", "tracks", "formats", "breakoutAccounts"];
const FLOOR = 100_000; // reel tables show 100K+ only — see data-contract.

function fail(msg) {
  console.error(`x ${msg}`);
  process.exit(1);
}

const files = fs.existsSync(DIGEST_DIR)
  ? fs.readdirSync(DIGEST_DIR).filter((f) => f.endsWith(".json"))
  : [];
if (files.length === 0) fail("no digest files found in data/digests/");

for (const f of files) {
  const p = path.join(DIGEST_DIR, f);
  let d;
  try {
    d = JSON.parse(fs.readFileSync(p, "utf-8"));
  } catch (e) {
    fail(`${f}: invalid JSON — ${e.message}`);
  }
  for (const k of REQUIRED) if (!(k in d)) fail(`${f}: missing required field "${k}"`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) fail(`${f}: date "${d.date}" is not YYYY-MM-DD`);
  if (path.basename(f, ".json") !== d.date) fail(`${f}: filename does not match "date" (${d.date})`);
  for (const lane of d.lanes) {
    for (const r of lane.reels || []) {
      if (typeof r.views !== "number") fail(`${f}: ${lane.label} item has non-numeric views`);
      if (!r.url) fail(`${f}: ${lane.label} / @${r.creator} missing url`);
    }
    // Soft check: warn if a whole lane is below the display floor.
    const shown = (lane.reels || []).filter((r) => r.views >= FLOOR);
    if ((lane.reels || []).length > 0 && shown.length === 0) {
      console.warn(`! ${f}: lane "${lane.label}" has no items >= 100K views; it will render empty.`);
    }
  }
}
console.log(`ok — ${files.length} digest file(s) valid`);

if (process.argv.includes("--validate-only")) process.exit(0);

console.log("-> deploying to Vercel production...");
try {
  execSync("vercel --prod --yes", { cwd: ROOT, stdio: "inherit" });
} catch (e) {
  fail(`vercel deploy failed (run \`vercel login\` and \`vercel link\` once first, or self-host with \`npm run serve\`) — ${e.message}`);
}
console.log("ok — published");
