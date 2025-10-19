import { describe, it, expect, vi } from "vitest";
import { computeWeeklyLeaderboard, startOfWeek, endOfWeek } from "../../lib/services/leaderboard-service";

function mockPrisma(grouped: Array<{ userId: string; _sum: { points: number } }>) {
  const upserts: any[] = [];
  const prisma: any = {
    pointsLedger: {
      groupBy: vi.fn(async () => grouped),
    },
    weeklyLeaderboard: {
      upsert: vi.fn(async (args: any) => {
        upserts.push(args);
        return { id: Math.random().toString(36).slice(2), ...args.create };
      }),
    },
    $transaction: vi.fn(async (ops: any[]) => Promise.all(ops.map((op) => op))),
  };
  return { prisma, upserts };
}

describe("leaderboard-service", () => {
  it("computes dense ranks and upserts weekly leaderboard", async () => {
    const ref = new Date("2025-10-15T12:00:00Z");
    const { prisma, upserts } = mockPrisma([
      { userId: "u1", _sum: { points: 30 } },
      { userId: "u2", _sum: { points: 50 } },
      { userId: "u3", _sum: { points: 50 } },
    ]);

    const rows = await computeWeeklyLeaderboard(prisma as any, ref);

    expect(rows).toEqual([
      { userId: "u2", totalPoints: 50, rank: 1 },
      { userId: "u3", totalPoints: 50, rank: 1 },
      { userId: "u1", totalPoints: 30, rank: 2 },
    ]);

    const ws = startOfWeek(ref);
    const we = endOfWeek(ref);

    // Ensure upserts were made with unique key (userId, weekStart)
    expect(upserts.length).toBe(3);
    for (const [i, r] of rows.entries()) {
      expect(upserts[i].where.userId_weekStart).toEqual({ userId: r.userId, weekStart: ws });
      expect(upserts[i].create).toMatchObject({ userId: r.userId, weekStart: ws, weekEnd: we, totalPoints: r.totalPoints, rank: r.rank });
    }
  });
});
