import type { PrismaClient } from "@prisma/client";

export function startOfWeek(date = new Date()): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day + 6) % 7; // Monday=0, Sunday=6
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - diff);
  return d;
}

export function endOfWeek(date = new Date()): Date {
  const start = startOfWeek(date);
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  return end;
}

type LeaderRow = { userId: string; totalPoints: number; rank: number };

export async function computeWeeklyLeaderboard(
  prisma: PrismaClient,
  referenceDate = new Date(),
): Promise<LeaderRow[]> {
  const weekStart = startOfWeek(referenceDate);
  const weekEnd = endOfWeek(referenceDate);

  const grouped = await prisma.pointsLedger.groupBy({
    by: ["userId"],
    where: {
      createdAt: { gte: weekStart, lt: weekEnd },
    },
    _sum: { points: true },
  });

  const rows = grouped
    .map((g) => ({ userId: g.userId, totalPoints: g._sum.points ?? 0 }))
    .sort((a, b) => b.totalPoints - a.totalPoints);

  // Dense ranks
  let currentRank = 0;
  let lastPoints: number | null = null;
  const ranked: LeaderRow[] = rows.map((row) => {
    if (lastPoints === null || row.totalPoints < lastPoints) {
      currentRank += 1;
      lastPoints = row.totalPoints;
    }
    return { ...row, rank: currentRank };
  });

  await prisma.$transaction(
    ranked.map((r) =>
      prisma.weeklyLeaderboard.upsert({
        where: { userId_weekStart: { userId: r.userId, weekStart } },
        update: { totalPoints: r.totalPoints, rank: r.rank, weekEnd },
        create: {
          userId: r.userId,
          weekStart,
          weekEnd,
          totalPoints: r.totalPoints,
          rank: r.rank,
        },
      }),
    ),
  );

  return ranked;
}
