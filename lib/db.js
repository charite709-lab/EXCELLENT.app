// Simple in-memory database for documents and summaries
// Not production-ready; used for tests and local development in this repo

const { randomUUID } = require('crypto');

const documents = new Map(); // id -> document
const summaries = new Map(); // docId -> [summaryVersion]
const locks = new Set(); // docIds currently being summarized

function createDocument({ id, title = '', content = '', metadata = {} }) {
  const existing = documents.get(id);
  if (existing) return existing;
  const doc = {
    id,
    title,
    content,
    metadata,
    status: 'new',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  documents.set(id, doc);
  return doc;
}

function upsertDocument(doc) {
  const existing = documents.get(doc.id);
  const updated = {
    ...(existing || {}),
    ...doc,
    updatedAt: new Date().toISOString(),
  };
  documents.set(updated.id, updated);
  return updated;
}

function getDocument(id) {
  return documents.get(id) || null;
}

function setDocumentStatus(id, status) {
  const doc = documents.get(id);
  if (!doc) return null;
  doc.status = status;
  doc.updatedAt = new Date().toISOString();
  documents.set(id, doc);
  return doc;
}

function addSummary(documentId, mode, structured, model = 'mock-structured') {
  const list = summaries.get(documentId) || [];
  const version = list.length + 1;
  const summary = {
    id: randomUUID(),
    documentId,
    mode, // 'short' | 'detailed'
    structured, // structured output object
    model,
    createdAt: new Date().toISOString(),
    version,
  };
  list.push(summary);
  summaries.set(documentId, list);
  return summary;
}

function getSummaries(documentId) {
  return summaries.get(documentId) || [];
}

function getLatestSummary(documentId, mode) {
  const list = summaries.get(documentId) || [];
  const filtered = mode ? list.filter((s) => s.mode === mode) : list;
  if (filtered.length === 0) return null;
  return filtered[filtered.length - 1];
}

function clearAll() {
  documents.clear();
  summaries.clear();
  locks.clear();
}

function tryAcquireLock(documentId) {
  if (locks.has(documentId)) return false;
  locks.add(documentId);
  return true;
}

function releaseLock(documentId) {
  locks.delete(documentId);
}

async function withDocumentLock(documentId, fn) {
  const acquired = tryAcquireLock(documentId);
  if (!acquired) {
    const err = new Error('Summary generation already in progress for this document');
    err.code = 'CONFLICT';
    throw err;
  }
  try {
    return await fn();
  } finally {
    releaseLock(documentId);
  }
}

module.exports = {
  createDocument,
  upsertDocument,
  getDocument,
  setDocumentStatus,
  addSummary,
  getSummaries,
  getLatestSummary,
  clearAll,
  withDocumentLock,
};
