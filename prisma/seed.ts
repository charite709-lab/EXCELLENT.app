import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create a sample user
  const user = await prisma.user.upsert({
    where: { email: 'jane.doe@example.com' },
    update: {},
    create: {
      email: 'jane.doe@example.com',
      name: 'Jane Doe',
    },
  })

  // Create a sample topic and document
  const topic = await prisma.topic.create({
    data: {
      name: 'TypeScript Basics',
      description: 'Covers fundamental TypeScript concepts.',
    },
  })

  const doc = await prisma.document.create({
    data: {
      title: 'TypeScript Handbook Summary',
      content: 'A brief overview of TypeScript types and features.',
      topic: { connect: { id: topic.id } },
    },
  })

  // Create a sample quiz linked to the topic and document
  const quiz = await prisma.quiz.create({
    data: {
      title: 'Intro to TypeScript Quiz',
      description: 'Assess your understanding of TypeScript basics.',
      status: 'PUBLISHED' as any,
      owner: { connect: { id: user.id } },
      topic: { connect: { id: topic.id } },
      document: { connect: { id: doc.id } },
    },
  })

  // Create questions
  // 1) MCQ
  const q1 = await prisma.question.create({
    data: {
      quiz: { connect: { id: quiz.id } },
      type: 'MCQ' as any,
      text: 'Which of the following is a valid TypeScript type annotation for a variable holding a string?',
      order: 1,
      explanation: {
        rationale: 'Type annotations use colon syntax. "let message: string" declares a string.',
        refUrl: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-annotations-on-variables',
      } as any,
      choices: {
        create: [
          {
            text: 'let message: string',
            isCorrect: true,
            order: 1,
            explanation: { note: 'Correct syntax for annotating a string variable.' } as any,
          },
          { text: 'let message = <string>', isCorrect: false, order: 2 },
          { text: 'string message = "hello"', isCorrect: false, order: 3 },
        ],
      },
    },
    include: { choices: true },
  })

  // 2) TRUE_FALSE
  const q2 = await prisma.question.create({
    data: {
      quiz: { connect: { id: quiz.id } },
      type: 'TRUE_FALSE' as any,
      text: 'TypeScript is a superset of JavaScript that adds static typing.',
      order: 2,
      correctBoolean: true,
      explanation: { rationale: 'This is the canonical definition of TypeScript.' } as any,
    },
  })

  // 3) SHORT_ANSWER
  const q3 = await prisma.question.create({
    data: {
      quiz: { connect: { id: quiz.id } },
      type: 'SHORT_ANSWER' as any,
      text: 'What keyword is used to define a TypeScript interface?',
      order: 3,
      correctAnswerText: 'interface',
      explanation: { hint: 'It starts with the letter "i".' } as any,
    },
  })

  // Create a sample attempt with answers
  const attempt = await prisma.attempt.create({
    data: {
      quiz: { connect: { id: quiz.id } },
      user: { connect: { id: user.id } },
      startedAt: new Date(),
    },
  })

  // Answer MCQ (correct)
  const correctChoice = q1.choices.find((c) => c.isCorrect)
  await prisma.attemptAnswer.create({
    data: {
      attempt: { connect: { id: attempt.id } },
      question: { connect: { id: q1.id } },
      selectedChoice: correctChoice ? { connect: { id: correctChoice.id } } : undefined,
      isCorrect: true,
      feedback: { explanation: 'Great job!' } as any,
    },
  })

  // Answer TRUE_FALSE (incorrect deliberately)
  await prisma.attemptAnswer.create({
    data: {
      attempt: { connect: { id: attempt.id } },
      question: { connect: { id: q2.id } },
      answerBoolean: false,
      isCorrect: false,
    },
  })

  // Answer SHORT_ANSWER (correct, case-insensitive)
  await prisma.attemptAnswer.create({
    data: {
      attempt: { connect: { id: attempt.id } },
      question: { connect: { id: q3.id } },
      answerText: 'Interface',
      isCorrect: true,
    },
  })

  // Compute score (2/3)
  const score = 2 / 3
  await prisma.attempt.update({
    where: { id: attempt.id },
    data: { completedAt: new Date(), score },
  })

  console.log('Seeded quiz, questions, choices, and a sample attempt.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
