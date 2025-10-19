const assert = require('assert');
const { createDocument, getSummaries, getDocument, clearAll } = require('../../lib/db');
const { handleSummaryRequest } = require('../../app/api/documents/[id]/summary/route');
const { setSummaryRateLimit } = require('../../lib/rate-limit');

(async () => {
  clearAll();
  setSummaryRateLimit(10, 60_000);

  createDocument({ id: 'doc-1', content: 'This is a test document. It has multiple sentences. Useful for summary.' });

  // First summarize (short)
  let res = await handleSummaryRequest({ documentId: 'doc-1', body: { mode: 'court' } });
  assert.equal(res.status, 201);
  assert.equal(res.body.ok, true);
  assert.equal(res.body.summary.version, 1);
  assert.equal(res.body.document.status, 'summarized');

  // Regenerate detailed
  res = await handleSummaryRequest({ documentId: 'doc-1', body: { mode: 'détaillé' } });
  assert.equal(res.status, 201);
  assert.equal(res.body.ok, true);
  assert.equal(res.body.summary.version, 2);

  const history = getSummaries('doc-1');
  assert.equal(history.length, 2, 'should have two versions');

  // Rate limiting: set to 1 per minute and attempt again
  setSummaryRateLimit(1, 60_000);
  res = await handleSummaryRequest({ documentId: 'doc-1', body: { mode: 'court' } });
  assert.equal(res.status, 429, 'expected rate limiting');
  assert.ok(/Too many summary requests|Rate limit exceeded/.test(res.body.error));

  // Document not found
  res = await handleSummaryRequest({ documentId: 'doc-missing', body: { mode: 'court' } });
  assert.equal(res.status, 404, 'missing doc should return 404');

  console.log('summary-api.test.js: PASS');
})().catch((err) => {
  console.error('summary-api.test.js: FAIL');
  console.error(err);
  process.exit(1);
});
