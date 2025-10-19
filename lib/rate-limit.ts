type Key = string;

export type RateLimitInfo = {
  limit: number;
  remaining: number;
  resetAt: number; // epoch ms when window resets
};

export class RateLimiter {
  private store: Map<Key, { count: number; resetAt: number }> = new Map();
  constructor(private limit: number, private intervalMs: number) {}

  check(key: Key): { ok: true; info: RateLimitInfo } | { ok: false; info: RateLimitInfo } {
    const now = Date.now();
    const record = this.store.get(key);
    if (!record || now >= record.resetAt) {
      const resetAt = now + this.intervalMs;
      this.store.set(key, { count: 1, resetAt });
      return { ok: true, info: { limit: this.limit, remaining: this.limit - 1, resetAt } };
    }

    if (record.count >= this.limit) {
      return { ok: false, info: { limit: this.limit, remaining: 0, resetAt: record.resetAt } };
    }

    record.count += 1;
    return { ok: true, info: { limit: this.limit, remaining: this.limit - record.count, resetAt: record.resetAt } };
  }
}

let singleton: RateLimiter | null = null;
export function getRateLimiter(rpm = 20) {
  if (!singleton) singleton = new RateLimiter(rpm, 60_000);
  return singleton;
}

// For tests
export function resetRateLimiter() {
  singleton = null;
}
