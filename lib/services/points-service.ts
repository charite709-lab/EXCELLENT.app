import type { PrismaClient, PointsLedger, PointsSource, QuizAttempt } from "@prisma/client";

export const DEFAULT_QA_POINTS = 2;
export const DEFAULT_SUMMARY_POINTS = 5;

export function computeQuizPoints(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0;
  const pct = score / maxScore;
  return Math.max(0, Math.round(pct * 100));
}

async function createLedgerEntry(
  prisma: PrismaClient,
  data: Omit<PointsLedger, "id" | "createdAt">,
): Promise<PointsLedger> {
  return prisma.pointsLedger.create({ data });
}

async function getExistingLedger(
  prisma: PrismaClient,
  userId: string,
  source: PointsSource,
  relatedId?: string | null,
): Promise<PointsLedger | null> {
  return prisma.pointsLedger.findFirst({
    where: {
      userId,
      source,
      relatedId: relatedId ?? undefined,
    },
  });
}

export async function awardPointsForChatReply(
  prisma: PrismaClient,
  params: { userId: string; conversationId: string; points?: number; reason?: string },
): Promise<PointsLedger> {
  const { userId, conversationId, points = DEFAULT_QA_POINTS, reason } = params;

  return prisma.$transaction(async (tx) => {
    const existing = await getExistingLedger(tx as unknown as PrismaClient, userId, "QA_REPLY", conversationId);
    if (existing) return existing;

    const entry = await createLedgerEntry(tx as unknown as PrismaClient, {
      userId,
      source: "QA_REPLY",
      relatedId: conversationId,
      points,
      reason: reason ?? "Q&A reply",
    } as any);

    return entry;
  });
}

export async function awardPointsForSummary(
  prisma: PrismaClient,
  params: { userId: string; summaryId: string; points?: number; reason?: string },
): Promise<PointsLedger> {
  const { userId, summaryId, points = DEFAULT_SUMMARY_POINTS, reason } = params;

  return prisma.$transaction(async (tx) => {
    const existing = await getExistingLedger(tx as unknown as PrismaClient, userId, "SUMMARY", summaryId);
    if (existing) return existing;

    const entry = await createLedgerEntry(tx as unknown as PrismaClient, {
      userId,
      source: "SUMMARY",
      relatedId: summaryId,
      points,
      reason: reason ?? "Summary created",
    } as any);

    return entry;
  });
}

export async function awardPointsForQuizAttempt(
  prisma: PrismaClient,
  params: { userId: string; quizAttemptId: string; score: number; maxScore: number; reason?: string },
): Promise<PointsLedger> {
  const { userId, quizAttemptId, score, maxScore, reason } = params;
  const points = computeQuizPoints(score, maxScore);

  return prisma.$transaction(async (tx) => {
    const existing = await getExistingLedger(tx as unknown as PrismaClient, userId, "QUIZ", quizAttemptId);
    if (existing) return existing;

    const entry = await createLedgerEntry(tx as unknown as PrismaClient, {
      userId,
      source: "QUIZ",
      relatedId: quizAttemptId,
      points,
      reason: reason ?? "Quiz performance",
    } as any);

    return entry;
  });
}

export async function awardPointsForQuizAttemptFromRecord(
  prisma: PrismaClient,
  quizAttemptId: string,
): Promise<PointsLedger> {
  const attempt = await prisma.quizAttempt.findUnique({ where: { id: quizAttemptId } });
  if (!attempt) throw new Error("QuizAttempt not found");
  return awardPointsForQuizAttempt(prisma, {
    userId: attempt.userId,
    quizAttemptId: attempt.id,
    score: attempt.score,
    maxScore: attempt.maxScore,
  });
}
