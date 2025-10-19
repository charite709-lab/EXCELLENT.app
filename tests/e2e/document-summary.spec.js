// Pseudo E2E test without external dependencies
// Simulates UI interactions by invoking the API handler and checking results

const assert = require('assert');
const { clearAll, createDocument, getSummaries } = require('../../lib/db');
const { handleSummaryRequest } = require('../../app/api/documents/[id]/summary/route');
const { setSummaryRateLimit } = require('../../lib/rate-limit');

(async () => {
  clearAll();
  setSummaryRateLimit(10, 60_000);

  createDocument({ id: 'doc-e2e', content: 'Lorem ipsum dolor sit amet. Consectetur adipiscing elit. Sed do eiusmod tempor.' });

  // Initial render would show latest summary (none), simulate regeneration click in short mode
  let res = await handleSummaryRequest({ documentId: 'doc-e2e', body: { mode: 'court' } });
  assert.equal(res.status, 201);
  const firstSummary = res.body.summary;
  assert.equal(firstSummary.mode, 'short');

  // Switch to detailed and regenerate
  res = await handleSummaryRequest({ documentId: 'doc-e2e', body: { mode: 'détaillé' } });
  assert.equal(res.status, 201);
  const secondSummary = res.body.summary;
  assert.equal(secondSummary.mode, 'detailed');

  const versions = getSummaries('doc-e2e');
  assert.equal(versions.length, 2);

  console.log('document-summary.spec.js: PASS');
})().catch((err) => {
  console.error('document-summary.spec.js: FAIL');
  console.error(err);
  process.exit(1);
});
