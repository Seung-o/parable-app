# Parable landing page

Next.js (App Router) site that introduces Parable and serves the download.

- `/ko`, `/en` — landing page in Korean and English. Reads the version from the latest release's `latest.json` (revalidated every 10 minutes).
- `/` — redirects to `/ko` or `/en`: the language the visitor last picked (`lang` cookie), otherwise the browser's `Accept-Language`, otherwise English (`proxy.ts`).
- `/download` — 302 redirect to the latest `Parable_<version>_aarch64.dmg` on GitHub Releases; falls back to the release page if `latest.json` can't be read. The dmg itself is never hosted here.

## Copy

All page and demo text lives in `lib/i18n.ts`. The demo's app strings follow the app's own `en`/`ko` locale files.

## Develop

```sh
pnpm install
pnpm dev
pnpm build
```

## Deploy on Vercel

Import this repository and set **Root Directory** to `web` (Framework preset: Next.js). No environment variables are needed.
