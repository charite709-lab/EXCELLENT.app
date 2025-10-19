// Simple in-memory rate limiter with categories
// Supports separate tracking for summarization requests

const buckets = new Map(); // key|category -> [timestamps]

let SUMMARY_LIMIT = 5; // default 5 per minute per document
let SUMMARY_WINDOW_MS = 60 * 1000;

function _bucketKey(key, category) {
  return `${category || 'default'}|${key}`;
}

function _now() {
  return Date.now();
}

function checkRateLimit({ key, category = 'default', limit = 60, windowMs = 60_000 }) {
  const k = _bucketKey(key, category);
  const now = _now();
  const arr = buckets.get(k) || [];
  // remove old entries
  const valid = arr.filter((t) => now - t < windowMs);
  buckets.set(k, valid);
  const remaining = limit - valid.length;
  let resetIn = 0;
  if (valid.length > 0) {
    const oldest = valid[0];
    resetIn = Math.max(0, windowMs - (now - oldest));
  }
  return { remaining, limit, resetIn };
}

function consumeOrThrow({ key, category = 'default', limit = 60, windowMs = 60_000, message }) {
  const k = _bucketKey(key, category);
  const now = _now();
  const { remaining, resetIn } = checkRateLimit({ key, category, limit, windowMs });
  if (remaining <= 0) {
    const err = new Error(
      message || `Rate limit exceeded for ${category}. Try again in ${Math.ceil(resetIn / 1000)}s.`
    );
    err.code = 'RATE_LIMITED';
    err.retryAfter = Math.ceil(resetIn / 1000);
    throw err;
  }
  const arr = buckets.get(k) || [];
  arr.push(now);
  buckets.set(k, arr);
  return { ok: true, remaining: remaining - 1 };
}

function setSummaryRateLimit(limit, windowMs) {
  SUMMARY_LIMIT = limit;
  SUMMARY_WINDOW_MS = windowMs;
}

function consumeSummaryRate({ documentId, message }) {
  return consumeOrThrow({
    key: `doc:${documentId}`,
    category: 'summary',
    limit: SUMMARY_LIMIT,
    windowMs: SUMMARY_WINDOW_MS,
    message: message || 'Too many summary requests. Please wait before trying again.',
  });
}

module.exports = {
  checkRateLimit,
  consumeOrThrow,
  consumeSummaryRate,
  setSummaryRateLimit,
};
