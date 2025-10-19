// Summary API route handler (framework-agnostic)
// Provides a function to handle summary generation requests for a document

const { getDocument, setDocumentStatus, addSummary, getSummaries, withDocumentLock } = require('../../../../../lib/db');
const { consumeSummaryRate } = require('../../../../../lib/rate-limit');
const { generateSummary, normalizeMode } = require('../../../../../lib/openai/summarize');

function formatResponse(summary, totalVersions) {
  return {
    id: summary.id,
    documentId: summary.documentId,
    version: summary.version,
    mode: summary.mode,
    createdAt: summary.createdAt,
    model: summary.model,
    structured: summary.structured,
    totalVersions,
  };
}

async function handleSummaryRequest({ documentId, body }) {
  const { mode: rawMode = 'court' } = body || {};
  const modeNorm = normalizeMode(rawMode);

  const doc = getDocument(documentId);
  if (!doc) {
    return { status: 404, body: { ok: false, error: 'Document not found' } };
  }

  // Rate limiting per document; separate category for summary
  try {
    consumeSummaryRate({ documentId });
  } catch (e) {
    return {
      status: 429,
      body: { ok: false, error: e.message, retryAfter: e.retryAfter || 60 },
    };
  }

  // Concurrency control per document
  try {
    return await withDocumentLock(documentId, async () => {
      setDocumentStatus(documentId, 'processing');
      const structured = await generateSummary({ mode: modeNorm, content: doc.content, metadata: doc.metadata });
      const summary = addSummary(documentId, modeNorm === 'short' ? 'short' : 'detailed', structured, 'mock-structured');
      setDocumentStatus(documentId, 'summarized');
      const totalVersions = getSummaries(documentId).length;
      return { status: 201, body: { ok: true, summary: formatResponse(summary, totalVersions), document: { id: doc.id, status: 'summarized' } } };
    });
  } catch (e) {
    if (e && e.code === 'CONFLICT') {
      return { status: 409, body: { ok: false, error: e.message } };
    }
    return { status: 500, body: { ok: false, error: 'Internal error' } };
  }
}

module.exports = {
  handleSummaryRequest,
};
