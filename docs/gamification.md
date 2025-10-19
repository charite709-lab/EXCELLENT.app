Gamification: Points Ledger and Weekly Leaderboard

Overview
- Points are awarded for user engagement across features: Q&A replies, summaries, quiz performance.
- Each award creates an immutable PointsLedger entry. Downstream aggregates (weekly leaderboards) are computed from the ledger.

Entities
- User/Profile: standard identity and display metadata.
- Conversation: chat threads attributed to a user.
- Summary: generated summaries associated with a conversation.
- QuizAttempt: captures quiz results (score/maxScore).
- PointsLedger: append-only records of awarded points with a source and optional relatedId to ensure idempotency.
- WeeklyLeaderboard: weekly rollup of total points per user with dense ranking.

Awarding Rules
- Q&A reply: +2 points per eligible assistant reply.
- Summary created: +5 points per generated summary.
- Quiz performance: points = round(100 * score / maxScore). Example: 7/10 -> 70 points.

Idempotency and Safety
- Ledger has a unique constraint on (userId, source, relatedId) so each event is awarded once.
- Service helpers check for an existing ledger entry and then write within a transaction.

Leaderboard Rollup
- Week is computed as ISO-like Monday 00:00 start to next Monday 00:00 end.
- Aggregate sum(points) grouped by user over the week window.
- Dense rank applied: ties receive the same rank and next rank is incremented by one.
- Results are upserted into WeeklyLeaderboard keyed by (userId, weekStart).

Cron Endpoint
- Path: /api/cron/update-leaderboard
- Method: GET
- Security: must include a secret token via query param `?secret=...` or header `Authorization: Bearer <token>`.
- Env var: set CRON_SECRET (or VERCEL_CRON_SECRET). Requests without the correct secret return 401.
- Vercel Cron: configure a schedule that hits this endpoint weekly or more frequently.

Developer Notes
- Database: Prisma with SQLite by default (DATABASE_URL). Adjust provider for production as needed.
- Migrations: included under prisma/migrations. Run `pnpm prisma:migrate:deploy`.
- Seeding: `pnpm seed` to populate sample users, ledger entries, and a leaderboard snapshot.
- Testing: `pnpm test` runs unit tests for awarding logic and leaderboard rollup.
