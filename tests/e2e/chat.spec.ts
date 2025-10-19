import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../server/index';

// Mock mode streaming
process.env.OPENAI_MOCK = '1';

describe('E2E chat streaming', () => {
  it('streams Server-Sent Events with assistant reply', async () => {
    const res = await request(app)
      .post('/api/chat')
      .set('Accept', 'text/event-stream')
      .send({ userId: 'stream-user', message: 'Hello there' })
      .buffer(true)
      .parse((res, cb) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk.toString('utf8')));
        res.on('end', () => cb(null, Buffer.from(data)));
      });

    expect(res.status).toBe(200);
    const text = res.body.toString('utf8');
    expect(text).toContain('data:');
    expect(text).toContain('event: end');
  });
});
