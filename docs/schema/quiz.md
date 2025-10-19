# Quiz Domain Schema

This document describes the Prisma data model for the Quiz domain, designed to support multiple question types (MCQ, True/False, Short Answer), quiz ownership, and attempt history. Explanations and feedback are stored using JSON fields for flexibility.

## Enumerations

- QuestionType
  - MCQ: Multiple-choice question. Options are modeled as Choice records; one or more can be correct (default is single correct).
  - TRUE_FALSE: Binary True/False question. Correctness stored as `Question.correctBoolean`.
  - SHORT_ANSWER: Free-text question. Expected answer stored as `Question.correctAnswerText`.

- QuizStatus
  - DRAFT: Not visible to end-users.
  - PUBLISHED: Visible and available for attempts.
  - ARCHIVED: Retained for history; not available for new attempts.

## Models and Relationships

- User
  - Owns quizzes and creates attempts.
  - Fields: id, email, name, createdAt
  - Relations: quizzes (Quiz[]), attempts (Attempt[])

- Topic
  - Topical grouping for documents and quizzes.
  - Fields: id, name, description
  - Relations: documents (Document[]), quizzes (Quiz[])

- Document
  - Optional content item that a quiz can be associated with.
  - Fields: id, title, content, topicId
  - Relations: topic (Topic?), quizzes (Quiz[])

- Quiz
  - The container for questions.
  - Fields: id, title, description, status, ownerId, topicId, documentId, createdAt, updatedAt
  - Relations: owner (User), topic (Topic?), document (Document?), questions (Question[]), attempts (Attempt[])
  - Indexes:
    - (ownerId, status) for ownership/status filtering
    - (topicId) to quickly find quizzes by topic
    - (documentId) to quickly find quizzes by document

- Question
  - A single question belonging to a quiz.
  - Fields: id, quizId, type, text, explanation (JSON), order, correctAnswerText?, correctBoolean?, createdAt
  - Relations: quiz (Quiz), choices (Choice[]), attempts (AttemptAnswer[])
  - Indexes: (quizId, order) for ordered retrieval per quiz

- Choice
  - A selectable option for MCQ questions.
  - Fields: id, questionId, text, isCorrect, explanation (JSON), order?
  - Relations: question (Question)
  - Indexes: (questionId)

- Attempt
  - A user's attempt to take a quiz.
  - Fields: id, quizId, userId, startedAt, completedAt?, score?
  - Relations: quiz (Quiz), user (User), answers (AttemptAnswer[])
  - Indexes: (userId, quizId, startedAt) to query attempt history efficiently

- AttemptAnswer
  - The record of a user's answer to a particular question within an attempt.
  - Fields: id, attemptId, questionId, selectedChoiceId?, answerText?, answerBoolean?, isCorrect?, feedback (JSON)
  - Relations: attempt (Attempt), question (Question), selectedChoice (Choice?)
  - Indexes: (attemptId), (questionId)

## JSON Fields for Explanations

- Question.explanation: Free-form structured data for hints or explanations per question.
- Choice.explanation: Per-choice rationale and references for MCQs.
- AttemptAnswer.feedback: Per-answer feedback that can be dynamic (e.g., AI-generated hints).

## Referential Integrity

- Deleting a Quiz cascades to its Questions, Choices, and Attempt records.
- Deleting a Question cascades to its Choices and related AttemptAnswer rows referencing it via foreign keys.
- Deleting a User cascades to their Attempts; quizzes remain but are protected via `RESTRICT` to avoid orphaning.

## Seeding

The `prisma/seed.ts` script seeds:
- A sample User
- A Topic and a Document
- A Quiz linked to the Topic and Document
- Three Questions (MCQ, TRUE_FALSE, SHORT_ANSWER) with Choices for the MCQ
- A sample Attempt with answers and a computed score

Run the following after installing dependencies:

- Set environment: `echo "DATABASE_URL=\"file:./dev.db\"" > .env`
- Generate client: `pnpm prisma generate`
- Apply migration: `pnpm prisma migrate dev --name quiz-schema`
- Seed: `pnpm prisma db seed`
- Explore: `pnpm prisma studio`
