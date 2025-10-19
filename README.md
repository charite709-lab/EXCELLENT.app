# Milestone 0.5 – Vercel deployment & health check

This repository contains a minimal Next.js App Router project configured for Vercel deployments using PNPM. It exposes a health endpoint to aid with environment verification and monitoring.

## Tech stack

- Next.js 14 (App Router)
- React 18
- PNPM 9
- TypeScript

## Getting started (local)

Prerequisites: Node >= 18.18 (recommended 20), PNPM 9

```
pnpm install
pnpm dev
# http://localhost:3000
```

Quality checks:

```
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

## Health endpoint

- Path: `/api/health`
- Returns HTTP 200 and JSON with:
  - `status: "ok"`
  - `gitSha` (from environment variables like `VERCEL_GIT_COMMIT_SHA`)
  - `db.connected` boolean and optional `reason`

If `DATABASE_URL` is not set or the DB is unreachable, `db.connected` will be `false`.

## Deploying to Vercel

- The project uses PNPM. Vercel should be configured to use PNPM with `pnpm install` and `pnpm build`.
- A `vercel.json` is included to pin the health function to Node 20 and disable caching for its responses.
- See `docs/deploy.md` for step-by-step deployment instructions, preview environment expectations, and troubleshooting tips.

Quick outline:
1. Import this repo into Vercel as a Next.js project.
2. Set env vars (optional but recommended): `DATABASE_URL`, `DATABASE_SSL`.
3. Push a branch to create a Preview deployment.
4. Verify:
   - `/` loads the landing page
   - `/api/health` returns 200 JSON with `status:"ok"` and a `gitSha`
   - If DB configured, `db.connected` is `true`

## Environment variables

- `DATABASE_URL` – Postgres connection string (optional)
- `DATABASE_SSL` – set to `true` if your DB requires SSL

Vercel provides `VERCEL_GIT_COMMIT_SHA` automatically for deployments.

## Troubleshooting

- If builds use npm instead of pnpm, set the Project Settings → Package Manager to PNPM, or rely on `vercel.json` `installCommand`.
- If DB connection fails, confirm the URL, SSL requirement, and any IP allow lists.

## License

MIT
