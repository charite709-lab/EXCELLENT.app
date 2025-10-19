# Environment Variables

This project uses a small set of environment variables. Copy .env.example to .env and edit as needed.

Required:
- DATABASE_URL — Connection string for the database
  - Default (SQLite): file:./dev.db
- NODE_ENV — development | test | production
  - Default: development

Optional:
- APP_PORT — Port for your app server if/when you add one (default: 3000)
- LOG_LEVEL — debug | info | warn | error (default: info)

Example .env for SQLite (local):

DATABASE_URL="file:./dev.db"
NODE_ENV="development"
APP_PORT="3000"
LOG_LEVEL="info"

Switching to Postgres later:
DATABASE_URL="postgresql://user:password@localhost:5432/appdb?schema=public"

Notes:
- Keep .env out of version control; .env.example documents expected variables
- Use different .env files (or overrides) per environment
- For production, use a secret manager or the hosting platform’s environment settings
