import prisma from "../../../lib/prisma";
import { computeWeeklyLeaderboard } from "../../../lib/services/leaderboard-service";

// Minimal handler compatible with Next.js 13+ Route Handlers signature.
// We avoid importing Next types to keep build lightweight.

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const secret = url.searchParams.get("secret") || request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const expected = process.env.CRON_SECRET || process.env.VERCEL_CRON_SECRET;

  if (!expected || secret !== expected) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }

  const result = await computeWeeklyLeaderboard(prisma);

  return new Response(JSON.stringify({ ok: true, updated: result.length }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}
