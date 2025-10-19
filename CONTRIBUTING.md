# Contributing Guide

Thanks for your interest in contributing! This repository focuses on developer experience and documentation with a minimal app surface. Please follow the guidelines below.

## Development workflow
- Use Node 18+ and pnpm 8+
- Install deps (when present): pnpm install
- Copy env: cp .env.example .env
- DB setup: pnpm db:migrate && pnpm db:seed
- Dev: pnpm dev
- Tests: pnpm test; E2E smoke: pnpm e2e
- Lint: pnpm lint
- Build: pnpm build

## Branching and PRs
- Create a feature branch from the active milestone branch when applicable
- Keep PRs focused and small
- Reference the related ticket in the PR description
- Include screenshots or logs as needed

## Commit messages
- Use Conventional Commits for clarity and automation
  - feat: add a new feature
  - fix: bug fix
  - docs: documentation only changes
  - chore: maintenance tasks
  - refactor: code changes that neither fix a bug nor add a feature
  - test: adding or updating tests

## Code style
- Keep code simple and self-explanatory
- Prefer small, composable modules/functions
- Add tests for critical paths when adding application code

## Database & Seeding
- Default to SQLite in development for simplicity
- Add/modify Prisma models in prisma/schema.prisma
- Run migrations with pnpm db:migrate
- Update prisma/seed.ts with realistic demo data
- Document any data model changes in docs and include a reset path

## Issue triage
- Use the provided GitHub issue templates
- Label issues appropriately (bug, enhancement, docs, DX, etc.)
- Ask for reproduction steps and environment details for bugs

## Code review
- Be respectful and constructive
- Request changes when necessary, but propose alternatives
- Approve when acceptance criteria are met and CI passes

## Releases
- Summarize changes clearly in PRs
- Ensure the production checklist is followed for any release of a real app

Thanks for helping improve the developer experience!
