# Deploying to Vercel (Milestone 0.5)

This document describes how to deploy this Next.js project to Vercel and verify the deployment health.

## Prerequisites

- Vercel account with access to import Git repositories
- Node.js v18.18+ (recommended v20) locally
- PNPM v9 installed locally (the project uses PNPM)
- (Optional) A database and connection string if you want `/api/health` to check connectivity

## 1) Import the project into Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel, click "Add New…" → "Project" and import this repository.
3. On the project setup screen:
   - Framework Preset: Next.js
   - Build Command: `pnpm build`
   - Install Command: `pnpm install`
   - Output Directory: (leave default for Next.js)
   - Node.js Version: 20.x
   - Use pnpm: enabled

The repo includes a `vercel.json` that sets defaults for build/install and ensures the `/api/health` function runs on Node 20.

## 2) Environment variables

Populate environment variables in Vercel → Settings → Environment Variables.

Recommended:
- `DATABASE_URL` – your Postgres connection string (optional). If unset, the health endpoint will mark `db.connected=false`.
- `DATABASE_SSL` – set to `true` if your DB requires SSL (for many hosted Postgres providers).

Vercel automatically provides useful metadata env vars such as `VERCEL_GIT_COMMIT_SHA` used by the health endpoint.

Tip: For local development, create an `.env.local` with the same variables.

## 3) Health endpoint

- URL: `/api/health`
- Method: GET
- Response: HTTP 200 JSON

Example payload:

```
{
  "status": "ok",
  "gitSha": "<commit-sha>",
  "db": { "connected": true },
  "serverTime": "2025-01-01T00:00:00.000Z"
}
```

If `DATABASE_URL` is not configured or the connection fails or times out (~3s), you will see `{ connected: false, reason: "..." }`.

## 4) Preview deployments

Every pull request/branch pushed to the repo will create a Vercel Preview deployment. Expect URLs like:

- https://<branch>-<team-or-user>-<project>.vercel.app

Checklist for a healthy preview:
- Root path `/` renders the landing page.
- `/api/health` returns 200 with `status:"ok"` and a `gitSha` (from Vercel environment).
- If using a database, `db.connected` is `true`.

## 5) Production deployment

Merge to the default branch to trigger a Production deployment. Verify the same checklist as previews.

## 6) Troubleshooting

- Build uses npm instead of pnpm
  - Ensure the Project Settings → General → "Package Manager" is PNPM, or keep `vercel.json` `installCommand` as `pnpm install`.
- Node version mismatch
  - Set Node 20 in Project Settings, or rely on `vercel.json` functions runtime. Local Node should be >=18.18.
- Database connection fails
  - Check `DATABASE_URL` correctness and network access.
  - Many providers require SSL. Set `DATABASE_SSL=true`.
  - Check database IP allow lists. Vercel functions may need egress access allowed.
- 404 for `/api/health`
  - Ensure the app router path exists at `app/api/health/route.ts` and the project framework is Next.js.

## 7) Local development

```
pnpm install
pnpm dev
# visit http://localhost:3000
```

Run checks locally:

```
pnpm lint
pnpm typecheck
pnpm build
```

## 8) Notes on Supabase

If using Supabase Postgres:
- Use the `postgres://` connection string labeled for "Server" usage (not the pooled connection unless your plan supports it).
- If your Supabase project enforces SSL, set `DATABASE_SSL=true` here and in Vercel.
- No IP allow list is needed by default; if you enable it, add Vercel’s egress IPs (available on Enterprise or via a NAT Gateway add-on).
