# Next.js + Sentry + CI Foundation

This repository sets up a minimal Next.js application with:

- GitHub Actions CI running pnpm install, lint, typecheck, test, and build with caching
- Sentry SDK for Next.js (client, server, and edge) with sample configuration
- Root layout wrapped with a Sentry Error Boundary and profiling enabled in the SDK
- A debug route to easily trigger an error and verify events in Sentry
- Environment variable validation and documentation

## CI Status

[![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/OWNER/REPO/actions/workflows/ci.yml)

Replace `OWNER/REPO` in the badge URL with your GitHub org/user and repository name.

## Getting Started

- Install dependencies: `pnpm install`
- Run the dev server: `pnpm dev`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Test: `pnpm test`
- Build: `pnpm build`

## Sentry Setup

This project uses the official Sentry Next.js SDK and supports Client, Server, and Edge runtimes via:

- `sentry.client.config.ts`
- `sentry.server.config.ts`
- `sentry.edge.config.ts`

The root layout (`app/layout.tsx`) is wrapped in a Sentry ErrorBoundary to capture client-side render errors.

### Required environment variables

Set the following variables (at minimum for production):

- `SENTRY_DSN` — Server DSN (URL)
- `NEXT_PUBLIC_SENTRY_DSN` — Client DSN (URL)

Optional (recommended for release tracking and source maps uploads in CI):

- `SENTRY_AUTH_TOKEN` — Auth token for `sentry-cli` uploads (scopes: `project:releases`, `org:read`, `org:write`, `project:read`)
- `SENTRY_ORG` — Organization slug
- `SENTRY_PROJECT` — Project slug

A helper validation module exists at `lib/env.ts`. It validates shapes and warns if required variables are missing at runtime in production. Missing DSNs do not fail CI builds but will prevent events from being sent.

### Local development

Create `.env.local` (ignored by git) and add your Sentry DSN(s):

```
SENTRY_DSN=https://xxx.ingest.sentry.io/123
NEXT_PUBLIC_SENTRY_DSN=https://xxx.ingest.sentry.io/123
```

### Vercel deployment

For Vercel deployments:

1. In your Vercel project, set Environment Variables for `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`, and optionally `SENTRY_AUTH_TOKEN`.
2. The Next.js config (`next.config.mjs`) is wrapped with `withSentryConfig` to enable source map upload during build when `SENTRY_AUTH_TOKEN` is present (typically in CI).
3. For release tracking, ensure `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, and `SENTRY_PROJECT` are present in the environment during the build. A `sentry.properties` file is also included with placeholders.

### Verifying events

In non-production environments, navigate to `/error-test` and click "Throw an error". This deliberately triggers a client-side error that the Sentry Error Boundary captures. In production, this route 404s by design.

## GitHub Actions CI

Workflow: `.github/workflows/ci.yml`

- Triggers on pushes and pull requests to `main` and `develop` branches
- Uses pnpm with caching for the pnpm store and the Next.js build cache
- Runs `pnpm install`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`

Ensure you enable the CI workflow as a required check to protect your main branch in your GitHub repository settings.
