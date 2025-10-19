# Next.js 14 + TypeScript + Tailwind + shadcn/ui + Prisma (Supabase) + NextAuth (Google)

Bootstrap MVP including:

- Next.js 14 (App Router, TS)
- Tailwind CSS with base theme tokens and shadcn/ui components (Button, Input, Card)
- ThemeProvider (system/light/dark) with toggle
- Prisma ORM configured for Supabase Postgres
- NextAuth with Google provider and Prisma adapter
- Protected /dashboard route and a top navigation bar with session state
- ESLint + Prettier, Husky + lint-staged
- GitHub Actions CI: lint, typecheck, build

## Getting started

1. Install dependencies

```bash
pnpm install
```

2. Configure environment variables

Copy `.env.example` to `.env` and set values:

- DATABASE_URL: Supabase connection string
- NEXTAUTH_URL: http://localhost:3000 (or your Vercel URL)
- NEXTAUTH_SECRET: a strong secret (you can generate with `openssl rand -base64 32`)
- GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET: from Google Cloud Console (OAuth 2.0 Web client)
- SENTRY_DSN: optional

3. Initialize the database

```bash
pnpm prisma:generate
pnpm prisma:migrate
```

4. Run the app

```bash
pnpm dev
```

Open http://localhost:3000

## Deploy (Vercel)

- Push your branch to GitHub. CI will run lint, typecheck, and build.
- Set environment variables in Vercel project settings (Environment Variables):
  - DATABASE_URL
  - NEXTAUTH_URL (the Vercel URL)
  - NEXTAUTH_SECRET
  - GOOGLE_CLIENT_ID
  - GOOGLE_CLIENT_SECRET
  - SENTRY_DSN (optional)
- Connect Vercel to your GitHub repo and deploy. After the first deploy, run `prisma migrate deploy` from a one-off job or include in your Vercel build step as needed.

## Notes

- This template stores the user and linked Google account via Prisma Adapter in the database. Sessions use JWT by default.
- The `/dashboard` route is protected both in the page and via middleware.
- shadcn/ui components are included locally under `src/components/ui`.
