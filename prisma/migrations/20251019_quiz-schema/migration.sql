-- Prisma Migration: Quiz domain schema (SQLite)

PRAGMA foreign_keys=OFF;

CREATE TABLE IF NOT EXISTS "User" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "name" TEXT,
  "createdAt" DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "Topic" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT
);

CREATE TABLE IF NOT EXISTS "Document" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "title" TEXT NOT NULL,
  "content" TEXT,
  "topicId" TEXT,
  CONSTRAINT "Document_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "Quiz" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT,
  "status" TEXT NOT NULL DEFAULT 'DRAFT',
  "ownerId" TEXT NOT NULL,
  "topicId" TEXT,
  "documentId" TEXT,
  "createdAt" DATETIME DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME,
  CONSTRAINT "Quiz_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "Quiz_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT "Quiz_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Quiz_owner_status_idx" ON "Quiz" ("ownerId", "status");
CREATE INDEX IF NOT EXISTS "Quiz_topic_idx" ON "Quiz" ("topicId");
CREATE INDEX IF NOT EXISTS "Quiz_document_idx" ON "Quiz" ("documentId");

CREATE TABLE IF NOT EXISTS "Question" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "quizId" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "text" TEXT NOT NULL,
  "explanation" JSON,
  "order" INTEGER NOT NULL,
  "correctAnswerText" TEXT,
  "correctBoolean" BOOLEAN,
  "createdAt" DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Question_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "Quiz"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Question_quiz_order_idx" ON "Question" ("quizId", "order");

CREATE TABLE IF NOT EXISTS "Choice" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "questionId" TEXT NOT NULL,
  "text" TEXT NOT NULL,
  "isCorrect" BOOLEAN NOT NULL DEFAULT 0,
  "explanation" JSON,
  "order" INTEGER,
  CONSTRAINT "Choice_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Choice_question_idx" ON "Choice" ("questionId");

CREATE TABLE IF NOT EXISTS "Attempt" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "quizId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "startedAt" DATETIME DEFAULT CURRENT_TIMESTAMP,
  "completedAt" DATETIME,
  "score" REAL,
  CONSTRAINT "Attempt_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "Quiz"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "Attempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Attempt_user_quiz_started_idx" ON "Attempt" ("userId", "quizId", "startedAt");

CREATE TABLE IF NOT EXISTS "AttemptAnswer" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "attemptId" TEXT NOT NULL,
  "questionId" TEXT NOT NULL,
  "selectedChoiceId" TEXT,
  "answerText" TEXT,
  "answerBoolean" BOOLEAN,
  "isCorrect" BOOLEAN,
  "feedback" JSON,
  CONSTRAINT "AttemptAnswer_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "Attempt"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "AttemptAnswer_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "AttemptAnswer_selectedChoiceId_fkey" FOREIGN KEY ("selectedChoiceId") REFERENCES "Choice"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "AttemptAnswer_attempt_idx" ON "AttemptAnswer" ("attemptId");
CREATE INDEX IF NOT EXISTS "AttemptAnswer_question_idx" ON "AttemptAnswer" ("questionId");

PRAGMA foreign_keys=ON;
