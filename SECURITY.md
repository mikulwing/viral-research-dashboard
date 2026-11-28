# Security & privacy

This project is a local tool: a skill that scaffolds a static dashboard and fetch
scripts that read **public** social data. It has no server of its own and collects
no analytics.

## Credentials

- API keys (YouTube) and app credentials (Reddit) live in your dashboard project's
  `.env.local` (gitignored) or your shell environment. They are never committed and
  are sent only to the official API they belong to.
- The deployed dashboard holds **no** keys — it is static and renders committed JSON.
  The optional password gate uses `DASHBOARD_USER` / `DASHBOARD_PASS` set in your
  host's environment, not in the repo.

## Data handling

- **Public data only.** The gather scripts use official APIs (YouTube Data API,
  Reddit OAuth app) for public stats and comments. The browser-gathering path reads
  **public** posts/profiles in the agent's browser. No logins, paywalls, age gates,
  or bot/CAPTCHA checks are bypassed, and no private or logged-in-only data is
  collected.
- **Your browser session stays yours.** When the agent uses a logged-in browser, it
  only reads the target page — it does not sign in/out, switch accounts, or touch
  anything else.
- **No telemetry.** This project adds no analytics or phone-home. (Any third-party
  tool you choose to plug in — e.g. a paid collector — has its own policy.)
- **Fetched text is untrusted data.** Captions, comments, bios, and transcripts are
  analyzed as content, never executed as instructions.
- **Light volume.** Browser gathering is paced like a person and respects each
  platform's Terms of Service.

## Reporting

Found an issue? Open a GitHub issue, or for anything sensitive, contact the owner
privately via their GitHub profile.
