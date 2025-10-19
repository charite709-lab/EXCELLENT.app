import { describe, it, expect } from 'vitest';
import { RateLimiter } from '../../lib/rate-limit';

describe('RateLimiter', () => {
  it('enforces limit within window and resets after interval', async () => {
    const limiter = new RateLimiter(2, 50); // 2 per 50ms
    const key = 'user1';

    const r1 = limiter.check(key);
    expect(r1.ok).toBe(true);
    const r2 = limiter.check(key);
    expect(r2.ok).toBe(true);
    const r3 = limiter.check(key);
    expect(r3.ok).toBe(false);

    await new Promise((r) => setTimeout(r, 60));
    const r4 = limiter.check(key);
    expect(r4.ok).toBe(true);
  });
});
