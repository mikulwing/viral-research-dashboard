import fs from "node:fs";
import path from "node:path";

export type Platform = "instagram" | "tiktok" | "youtube" | "x";

export type Site = {
  brand: string;
  dot: string;
  subtitle: string;
  heroTitle: string;
  heroBlurb: string;
  sourceLabel: string;
  platform: Platform;
  emptyHint: string;
};

const DEFAULTS: Site = {
  brand: "RESEARCH",
  dot: ".",
  subtitle: "Trend intel — internal",
  heroTitle: "Viral Research",
  heroBlurb:
    "A weekly look at what's getting real reach in our niche — the posts, the formats that repeat, the accounts breaking out, and the sounds worth watching.",
  sourceLabel: "static data · generated manually",
  platform: "instagram",
  emptyHint: "Drop a dated JSON in data/digests/ to publish a week.",
};

const SITE_FILE = path.join(process.cwd(), "data", "site.json");

export function getSite(): Site {
  if (!fs.existsSync(SITE_FILE)) return DEFAULTS;
  try {
    const raw = JSON.parse(fs.readFileSync(SITE_FILE, "utf-8")) as Partial<Site>;
    return { ...DEFAULTS, ...raw };
  } catch {
    return DEFAULTS;
  }
}

/** Build a profile URL for an @handle on the site's primary platform. */
export function profileUrl(handle: string, platform: Platform): string {
  const h = handle.replace(/^@/, "");
  switch (platform) {
    case "tiktok":
      return `https://www.tiktok.com/@${h}`;
    case "youtube":
      return `https://www.youtube.com/@${h}`;
    case "x":
      return `https://x.com/${h}`;
    case "instagram":
    default:
      return `https://www.instagram.com/${h}/`;
  }
}
