import fs from "node:fs";
import path from "node:path";

export type Reel = {
  rank: number;
  views: number;
  creator: string;
  followers: number;
  breakout: number; // views / followers — "punching above their size". 0 = not meaningful (renders "—").
  hook: string;
  format?: string; // template label
  track?: string; // identifiable track/sound, if any
  url: string;
  offBrand?: boolean;
  // Display override for the reach cell when raw plays aren't available
  // (e.g. an account that hides view counts → "26.4K likes").
  metric?: string;
};

export type Lane = { label: string; reels: Reel[] };

export type Track = {
  // For named songs/sounds: the title. For unnamed/original audio: a short descriptor.
  title: string;
  artist?: string; // artist, or the audio owner's @handle if known
  kind?: string; // "remix" | "edit" | "original" | "mashup" | "original-audio" | "reused-audio"
  appearances: number; // best-effort count of items featuring it IN THIS SWEEP
  soundType?: "shared" | "original";
  soundReels?: number; // items using the shared sound, when soundType === "shared"
  exampleUrl?: string; // single example
  examples?: string[]; // multiple links when the same audio recurs
  needsId?: boolean; // name unknown — open in-app to identify
  note?: string;
};

/** Named songs/sounds vs unnamed "original/reused audio" (needs manual ID). */
export function isUnnamedAudio(t: Track): boolean {
  return (
    t.needsId === true ||
    t.kind === "original-audio" ||
    t.kind === "reused-audio"
  );
}

export type Format = {
  template: string;
  count: number; // recurrences across the top items
  medianViews: number;
  example?: string; // a representative hook
};

export type BreakoutAccount = {
  handle: string;
  followers: number;
  topViews: number;
  breakout: number; // topViews / followers
  note?: string;
};

export type TrendItem = { heading: string; body: string };

export type Digest = {
  date: string; // YYYY-MM-DD
  title?: string;
  source: string;
  window: string;
  rankBy: string;
  note?: string;
  soundNote?: string; // caveat about sound-usage counts (shown under the Tracks heading)
  lanes: Lane[];
  tracks: Track[];
  formats: Format[];
  breakoutAccounts: BreakoutAccount[];
  trendRead?: TrendItem[];
  excluded?: string;
};

export type ChannelReel = {
  title: string;
  plays: number;
  likes: number;
  comments: number;
  format?: string;
  note?: string;
  url: string;
};

export type Channel = {
  handle: string;
  name: string;
  verified?: boolean;
  updated: string;
  followers: number;
  posts: number;
  bio: string;
  summary: string;
  topReels: ChannelReel[];
  whatWorks: TrendItem[];
  trialReels: TrendItem[];
  recommendations: TrendItem[];
};

const DIGEST_DIR = path.join(process.cwd(), "data", "digests");
const CHANNEL_FILE = path.join(process.cwd(), "data", "channel.json");

export function getChannel(): Channel | null {
  if (!fs.existsSync(CHANNEL_FILE)) return null;
  return JSON.parse(fs.readFileSync(CHANNEL_FILE, "utf-8")) as Channel;
}

export function getDigests(): Digest[] {
  if (!fs.existsSync(DIGEST_DIR)) return [];
  return fs
    .readdirSync(DIGEST_DIR)
    .filter((f) => f.endsWith(".json"))
    .map(
      (f) =>
        JSON.parse(fs.readFileSync(path.join(DIGEST_DIR, f), "utf-8")) as Digest
    )
    .sort((a, b) => b.date.localeCompare(a.date)); // newest first
}

export function getDigest(date: string): Digest | undefined {
  return getDigests().find((d) => d.date === date);
}

/** 398800 -> "398.8K", 1500 -> "1.5K", 980 -> "980" */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return `${n}`;
}

/** 21.34 -> "21×", 1.8 -> "1.8×" */
export function formatRatio(n: number): string {
  return n >= 10 ? `${Math.round(n)}×` : `${n.toFixed(1)}×`;
}
