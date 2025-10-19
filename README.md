# Developer Experience and Documentation

This repository provides a clean, well-documented developer experience to help you get productive quickly.

What’s included:
- Comprehensive docs for local development, testing, environment variables, production readiness, and troubleshooting
- Ready-to-use package.json scripts that cover everyday workflows (dev, lint, test, build, db:migrate, db:seed, e2e)
- Prisma project layout with a realistic schema (SQLite by default) and a rich seed dataset
- CONTRIBUTING guidelines and GitHub issue templates

Quick links:
- Docs: ./docs
  - Getting Started: ./docs/getting-started.md
  - Testing Strategy: ./docs/testing.md
  - Environment Variables: ./docs/env.md
  - Production Checklist: ./docs/production-checklist.md
- Prisma: ./prisma (schema + seed script)
- Contribution Guide: ./CONTRIBUTING.md

## Prerequisites
- Node.js 18+ (LTS recommended)
- pnpm 8+

Optional:
- Docker (if you prefer Postgres locally); by default we use SQLite for simplicity

## Quickstart
1) Install dependencies (if any have been added):
   pnpm install

2) Set up your environment variables by copying the example file:
   cp .env.example .env

3) Create and migrate the database (SQLite by default):
   pnpm db:migrate

4) Seed the database with demo data:
   pnpm db:seed

5) Start the dev workflow:
   pnpm dev

Other useful commands:
- Lint: pnpm lint
- Unit tests: pnpm test
- Build: pnpm build
- E2E smoke test: pnpm e2e

## Repository Structure
- docs/ — Developer documentation
- prisma/
  - schema.prisma — Database schema
  - seed.ts — Script to populate rich demo data
- scripts/ — Small workflow helper scripts (shell/Node)
- .github/ISSUE_TEMPLATE — Templates for bug reports and feature requests

## Notes on the App Skeleton
This repository intentionally keeps the runtime “app” surface minimal so the documentation and workflows are the focus. The dev/test/build scripts are designed to run successfully in a clean environment even without additional dependencies, while still providing a well-trodden path to expand into a full app.

If you adopt Prisma in earnest, run:
- pnpm add -D prisma
- pnpm add @prisma/client
- npx prisma generate

Then the db:migrate and db:seed scripts will use Prisma tooling directly.

## Troubleshooting
Common issues and fixes are documented in ./docs/getting-started.md and ./docs/production-checklist.md.
