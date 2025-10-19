# Testing Strategy

This repository provides a pragmatic testing approach you can scale as the product grows.

## Test types
- Unit tests: fast, isolated logic tests
- Integration tests: exercise modules together, e.g., database + data access layer
- E2E tests: exercise the application as a user would (e.g., API/UI flows)

## Commands
- Unit tests: pnpm test
- E2E smoke test: pnpm e2e

These commands are implemented as lightweight Node scripts so they pass in a clean environment. Replace them with your preferred tools as you add real application code.

Recommended stacks:
- Unit/integration: Vitest or Jest
- E2E: Playwright

## Adding real tests
1) Choose a test runner (Vitest recommended)
   - pnpm add -D vitest
   - Update package.json:
     - test: "vitest"
2) Add a test directory (e.g., tests/) and write your first test.
3) For E2E with Playwright
   - pnpm create playwright@latest
   - Update the e2e script to: "playwright test --config=playwright.config.ts"

## Database test strategy
- For unit tests, mock or stub the DB layer.
- For integration tests, consider using an isolated SQLite database per test run (e.g., file:./test-<random>.db), run migrations, seed minimal fixtures, and tear down.
- For E2E, seed realistic data using prisma/seed.ts or a smaller test-only seed to keep tests fast and deterministic.

## CI tips
- Keep unit tests fast (< 1s ideally per suite)
- Run E2E smoke tests on every PR; full regression nightly or on demand
- Use artifacts (screenshots/videos) from E2E runs to simplify debugging
