# Production Checklist

Use this checklist when preparing to deploy.

## Build & Runtime
- Build succeeds (pnpm build)
- Lock down Node version (engines in package.json, or use .nvmrc)
- Health endpoint available (e.g., /healthz) and monitored

## Database
- DATABASE_URL set for production (Postgres recommended)
- Run migrations during deployment (pnpm db:migrate)
- Seed optional demo data only in non-production environments
- Backups configured and tested (automated + restore drills)

## Security
- Secrets managed via platform or dedicated secret manager
- HTTPS enforced (TLS)
- CORS configured appropriately
- Dependencies audited (pnpm audit) and patched as needed
- Keep .env and other secrets out of version control

## Observability
- Structured logging with correlation IDs (if applicable)
- Centralized log collection (e.g., hosted log platform)
- Metrics and dashboards for key health indicators
- Error monitoring (e.g., Sentry) with alerting

## Operations
- Automated deploy pipeline with rollback plan
- Runbook and on-call rotation (if applicable)
- Resource sizing validated under load (CPU/mem/db connections)
- Feature flags documented and manageable (if used)

## Post-deploy
- Verify DB migrations completed
- Verify health checks passing
- Smoke test critical flows (can be automated via pnpm e2e)
- Announce release notes and summarize changes
