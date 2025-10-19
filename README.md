# Next.js Google Auth + Theming (Milestone 0.1)

This repository bootstraps a Next.js 14 (App Router) application with:

- TypeScript + absolute imports (@/*)
- Tailwind CSS + basic shadcn/ui-style primitives (Button, Input, Card)
- next-themes for light/dark mode
- NextAuth (Google provider) with Prisma adapter
- Prisma schema targeting a Supabase Postgres database
- ESLint (Next + Tailwind + a11y), Prettier, Husky pre-commit + lint-staged
- Vitest + Testing Library for unit tests
- Playwright for a simple e2e smoke test

## Quickstart

1. Install dependencies

```bash
pnpm install
```

2. Copy environment variables

```bash
cp .env.example .env.local
```

Fill in the values for:

- NEXTAUTH_SECRET (generate a random string, e.g., `openssl rand -base64 32`)
- GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET (see Google setup)
- DATABASE_URL (Supabase Postgres connection string)

3. Google OAuth setup

- Create a Google Cloud project and enable the OAuth consent screen
- Create OAuth credentials (Web application)
- Authorized redirect URI:
  - http://localhost:3000/api/auth/callback/google
- Put the Client ID/Secret in your `.env.local`

4. Prisma setup

```bash
pnpm prisma:generate
pnpm prisma:migrate
pnpm db:seed
```

5. Run the app

```bash
pnpm dev
```

Visit http://localhost:3000, toggle the theme, and sign in with Google. The `/dashboard` page is protected and will redirect unauthenticated users to sign in.

## Scripts

- `pnpm dev` – Start Next.js dev server
- `pnpm build` – Build the app
- `pnpm start` – Start the production server
- `pnpm lint` – Lint the project
- `pnpm typecheck` – Typecheck the project
- `pnpm test` – Run unit tests (Vitest)
- `pnpm test:e2e` – Run Playwright e2e tests (starts the dev server)
- `pnpm prisma:migrate` – Run Prisma migrations
- `pnpm db:seed` – Run database seed script

## Notes on Vercel

- Ensure the following env vars are set in your Vercel project:
  - NEXTAUTH_URL (Vercel preview/production URL)
  - NEXTAUTH_SECRET
  - AUTH_TRUST_HOST=true (optional for preview)
  - GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET
  - DATABASE_URL (Supabase connection string)

## Testing

- Unit tests: `pnpm test`
- E2E tests: `pnpm test:e2e` (requires browsers; install with `npx playwright install` if running locally)

## Project Structure

- `app/` – Next.js App Router pages, API routes
- `components/` – UI components and theme components
- `lib/` – Utilities and shared clients (Prisma, auth)
- `prisma/` – Prisma schema, migrations, and seeds
- `tests/` – Unit and e2e tests
