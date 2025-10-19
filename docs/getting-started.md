# Getting Started (Local Development)

This guide walks you through setting up the project locally and understanding the developer workflows.

## Prerequisites
- Node.js 18+ (LTS recommended)
- pnpm 8+

Optional:
- Docker (if you prefer Postgres instead of SQLite)

## 1) Install dependencies
If/when dependencies are added:

- pnpm install

This repo is intentionally dependency-light to ensure a smooth bootstrap experience. As you expand the app (e.g., add a web server, framework, or UI library), add dependencies normally.

## 2) Environment variables
Copy the example file and adjust values as needed:

- cp .env.example .env

See docs/env.md for details on each variable and defaults. For SQLite, the default is a local file in ./prisma/dev.db, so you can often use the example as-is.

## 3) Database setup
By default, we use SQLite for fast local iterations.

- pnpm db:migrate
- pnpm db:seed

These commands are safe to run repeatedly. If you later switch to Postgres, update the DATABASE_URL in .env and revisit the Prisma docs for the correct connection string.

Resetting the database:
- Delete prisma/dev.db and rerun migrations: rm -f prisma/dev.db && pnpm db:migrate
- Re-seed: pnpm db:seed

See also: docs/env.md and docs/production-checklist.md for DB guidance.

## 4) Start the dev workflow
- pnpm dev

In this scaffold, the dev script runs a small helper that confirms your environment is set up. Replace or extend it with your actual application server (e.g., Node, Next.js, Remix, Vite, Express, Fastify, etc.).

## 5) Testing and linting
- Lint: pnpm lint
- Unit tests: pnpm test
- E2E smoke test: pnpm e2e

See docs/testing.md for the testing strategy and how to add real tests as the app grows.

## 6) Building for production
- pnpm build

This repository ships a no-op build that succeeds by default so your CI can validate the workflow plumbing. Update the build script once you add a real build step (e.g., TypeScript compile, bundling, etc.).

## Troubleshooting
- Command not found (pnpm): Install pnpm globally or use corepack enable
- Migration/seed fails: Ensure DATABASE_URL is configured in .env
- Permission errors on dev.db: Ensure you have write permissions in the repo directory
- Node version mismatch: Use Node 18+ LTS (or switch via nvm)
