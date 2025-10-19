import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../../server/index';
import { prisma, ensureDatabase } from '../../lib/db';

// Force mock mode
process.env.OPENAI_MOCK = '1';

describe('Chat API', () => {
  beforeAll(async () => {
    await ensureDatabase();
  });

  it('returns a non-streamed reply and persists messages', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ userId: 'u1', message: 'Hello', stream: false })
      .expect(200);

    expect(res.body.reply).toBeTruthy();
    expect(res.body.model).toBeTruthy();
    const conversations = await prisma.conversation.findMany({ where: { userId: 'u1' } });
    expect(conversations.length).toBeGreaterThanOrEqual(1);
    const convo = conversations[conversations.length - 1];
    const messages = await prisma.message.findMany({ where: { conversationId: convo.id } });
    // user + assistant
    expect(messages.length).toBe(2);
    expect(messages[1].model).toBe(res.body.model);
  });

  it('enforces rate limit', async () => {
    // RATE_LIMIT_RPM is 20 by default; we simulate by sending 21 requests quickly
    const results = await Promise.all(
      Array.from({ length: 21 }).map((_, i) =>
        request(app).post('/api/chat').send({ userId: 'rl-user', message: `Hi ${i}`, stream: false }),
      ),
    );
    const statuses = results.map((r) => r.status);
    expect(statuses.some((s) => s === 429)).toBe(true);
  });
});
