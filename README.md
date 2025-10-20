# Minimal Next.js 14 + Tailwind Starter

A minimal, deployable Next.js 14 (App Router) app with Tailwind CSS and a light/dark theme toggle. No authentication or environment variables required.

## Tech
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- next-themes for light/dark mode

## Getting started

Prerequisites:
- Node.js 18+ (or 20+ recommended)
- pnpm 8+

Install dependencies:

```bash
pnpm install
```

Run the dev server:

```bash
pnpm dev
```

Open http://localhost:3000 to view the homepage.

Build for production:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

Lint and Typecheck:

```bash
pnpm lint
pnpm typecheck
```

## Health check

A simple health endpoint is available at:

```
GET /api/health -> { "status": "ok" }
```

## Deployment

This project is ready to deploy to Vercel out of the box. Push to a Git repository and import it on Vercel. The preview URL should display the homepage.

## Environment variables

None are required to run locally or on Vercel.

See `.env.example` for future placeholders.
