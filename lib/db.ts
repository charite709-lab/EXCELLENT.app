import { PrismaClient } from '@prisma/client';
import { env } from './env';

// Ensure DATABASE_URL is set for Prisma client
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = env.DATABASE_URL;
}

// Ensure single PrismaClient instance across hot reloads/tests
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({});
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Create SQLite tables if they do not yet exist. This avoids needing migrations in CI.
export async function ensureDatabase() {
  // Only attempt auto-create for SQLite
  if (!env.DATABASE_URL.startsWith('file:')) return;

  await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS Conversation (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  );`);

  await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS Message (
    id TEXT PRIMARY KEY,
    conversationId TEXT NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    model TEXT,
    promptTokens INTEGER,
    completionTokens INTEGER,
    totalTokens INTEGER,
    latencyMs INTEGER,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversationId) REFERENCES Conversation(id) ON DELETE CASCADE
  );`);
}
