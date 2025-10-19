const assert = require('assert');
const { generateSummary, normalizeMode } = require('../../lib/openai/summarize');

(async () => {
  const content = 'Court statement. Then additional context. Final conclusion.';
  const metadata = { source: 'test' };

  // Short mode
  const short = await generateSummary({ mode: 'court', content, metadata });
  assert.equal(short.mode, 'court');
  assert.ok(short.summary.length > 0, 'short summary missing');
  assert.ok(Array.isArray(short.keyPoints) && short.keyPoints.length > 0, 'short keyPoints missing');

  // Detailed mode - French accented
  const detailed = await generateSummary({ mode: 'détaillé', content, metadata });
  assert.equal(detailed.mode, 'détaillé');
  assert.ok(detailed.details && detailed.details.background, 'detailed background missing');
  assert.ok(Array.isArray(detailed.details.arguments), 'detailed arguments missing');
  assert.ok(typeof detailed.details.conclusion === 'string', 'detailed conclusion missing');

  // Normalization
  assert.equal(normalizeMode('court'), 'short');
  assert.equal(normalizeMode('détaillé'), 'detailed');

  console.log('summary-formatter.test.js: PASS');
})().catch((err) => {
  console.error('summary-formatter.test.js: FAIL');
  console.error(err);
  process.exit(1);
});
