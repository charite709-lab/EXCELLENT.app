import { describe, it, expect, vi, beforeEach } from "vitest";
import { awardPointsForChatReply, awardPointsForSummary, awardPointsForQuizAttempt, computeQuizPoints, DEFAULT_QA_POINTS, DEFAULT_SUMMARY_POINTS } from "../../lib/services/points-service";

function mockPrisma() {
  const create = vi.fn(async (args: any) => ({ id: "pl1", createdAt: new Date(), ...args.data }));
  const findFirst = vi.fn(async () => null);
  const $transaction = vi.fn(async (fn: any) => fn({ pointsLedger: { create, findFirst } }));
  return {
    pointsLedger: {
      create,
      findFirst,
    },
    $transaction,
  } as any;
}

describe("points-service", () => {
  let prisma: any;
  beforeEach(() => {
    prisma = mockPrisma();
  });

  it("awards points for chat reply with idempotency", async () => {
    const res1 = await awardPointsForChatReply(prisma, { userId: "u1", conversationId: "c1" });
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(prisma.pointsLedger.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ userId: "u1", source: "QA_REPLY", relatedId: "c1", points: DEFAULT_QA_POINTS }),
    });

    // Now simulate duplicate
    prisma.pointsLedger.findFirst.mockResolvedValueOnce(res1);
    const res2 = await awardPointsForChatReply(prisma, { userId: "u1", conversationId: "c1" });
    expect(res2).toEqual(res1);
    expect(prisma.pointsLedger.create).toHaveBeenCalledTimes(1);
  });

  it("awards points for summary with default points", async () => {
    const res = await awardPointsForSummary(prisma, { userId: "u2", summaryId: "s1" });
    expect(res.points).toBe(DEFAULT_SUMMARY_POINTS);
    expect(res.source).toBe("SUMMARY");
  });

  it("awards points for quiz attempt based on score", async () => {
    const res = await awardPointsForQuizAttempt(prisma, { userId: "u3", quizAttemptId: "q1", score: 7, maxScore: 10 });
    expect(res.points).toBe(70);
    expect(res.source).toBe("QUIZ");
  });

  it("computes quiz points correctly", () => {
    expect(computeQuizPoints(10, 10)).toBe(100);
    expect(computeQuizPoints(0, 10)).toBe(0);
    expect(computeQuizPoints(3, 12)).toBe(25);
    expect(computeQuizPoints(5, 0)).toBe(0);
  });
});
