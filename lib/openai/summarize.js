// Mocked OpenAI structured output summarizer
// Provides deterministic structured output for short ('court') and detailed ('détaillé') modes

const { buildSummaryPrompt, systemInstructions } = require('../prompts/summary');

function normalizeMode(mode) {
  if (!mode) return 'short';
  const m = String(mode).toLowerCase();
  if (m.startsWith('cour')) return 'short';
  if (m.includes('etail')) return 'detailed';
  if (m.includes('étaill') || m.includes('détaill')) return 'detailed';
  if (m === 'detailed') return 'detailed';
  return 'short';
}

function splitSentences(text) {
  const parts = String(text).split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
  return parts.length ? parts : [String(text).slice(0, 180)];
}

function pickKeyPoints(text, max = 5) {
  const sentences = splitSentences(text);
  const points = sentences.slice(0, Math.min(max, sentences.length));
  return points.map((s, i) => s.replace(/^\d+\.?\s*/, '').trim());
}

function generateShort(content, metadata = {}) {
  const sentences = splitSentences(content);
  const summary = sentences[0] || content.slice(0, 200);
  const keyPoints = pickKeyPoints(content, 4);
  return {
    mode: 'court',
    summary,
    keyPoints,
    metadata,
  };
}

function generateDetailed(content, metadata = {}) {
  const sentences = splitSentences(content);
  const background = sentences.slice(0, 2).join(' ');
  const argumentsList = pickKeyPoints(content, 6);
  const conclusion = sentences[sentences.length - 1] || sentences[0] || '';
  return {
    mode: 'détaillé',
    summary: sentences.slice(0, 3).join(' '),
    keyPoints: argumentsList.slice(0, 5),
    details: {
      background,
      arguments: argumentsList,
      conclusion,
    },
    metadata,
  };
}

// Simulate an OpenAI structured output API call
async function generateSummary({ mode = 'court', content, metadata = {}, model = 'mock-structured' }) {
  const normalized = normalizeMode(mode);
  // Build prompt strings (not used by the mock but exported for completeness)
  buildSummaryPrompt({ mode: normalized, content, metadata });
  systemInstructions(normalized);

  if (normalized === 'short') {
    return generateShort(content, metadata);
  }
  return generateDetailed(content, metadata);
}

module.exports = {
  normalizeMode,
  generateSummary,
  generateShort,
  generateDetailed,
};
