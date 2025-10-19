import { PrismaClient } from "@prisma/client";
import { awardPointsForChatReply, awardPointsForQuizAttempt, awardPointsForSummary } from "../lib/services/points-service";
import { computeWeeklyLeaderboard } from "../lib/services/leaderboard-service";

const prisma = new PrismaClient();

async function main() {
  const alice = await prisma.user.create({ data: { name: "Alice", email: "alice@example.com", profile: { create: { handle: "alice" } } } });
  const bob = await prisma.user.create({ data: { name: "Bob", email: "bob@example.com", profile: { create: { handle: "bob" } } } });

  const conv1 = await prisma.conversation.create({ data: { userId: alice.id, title: "Algebra" } });
  const conv2 = await prisma.conversation.create({ data: { userId: bob.id, title: "Biology" } });

  const sum1 = await prisma.summary.create({ data: { userId: alice.id, conversationId: conv1.id, content: "Summary of algebra." } });
  const sum2 = await prisma.summary.create({ data: { userId: bob.id, conversationId: conv2.id, content: "Summary of biology." } });

  await awardPointsForChatReply(prisma, { userId: alice.id, conversationId: conv1.id });
  await awardPointsForChatReply(prisma, { userId: bob.id, conversationId: conv2.id });

  await awardPointsForSummary(prisma, { userId: alice.id, summaryId: sum1.id });
  await awardPointsForSummary(prisma, { userId: bob.id, summaryId: sum2.id });

  const qaAttempt1 = await prisma.quizAttempt.create({ data: { userId: alice.id, score: 8, maxScore: 10 } });
  const qaAttempt2 = await prisma.quizAttempt.create({ data: { userId: bob.id, score: 5, maxScore: 10 } });

  await awardPointsForQuizAttempt(prisma, { userId: alice.id, quizAttemptId: qaAttempt1.id, score: qaAttempt1.score, maxScore: qaAttempt1.maxScore });
  await awardPointsForQuizAttempt(prisma, { userId: bob.id, quizAttemptId: qaAttempt2.id, score: qaAttempt2.score, maxScore: qaAttempt2.maxScore });

  await computeWeeklyLeaderboard(prisma);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
