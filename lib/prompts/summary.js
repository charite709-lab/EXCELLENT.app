// Prompt builders for summary generation

function buildSummaryPrompt({ mode, content, metadata = {} }) {
  const header = mode === 'short' ? 'Mode: court (short)' : 'Mode: détaillé (detailed)';
  const metaStr = Object.keys(metadata).length ? `Metadata: ${JSON.stringify(metadata)}` : 'Metadata: {}';
  return [
    'You are an assistant that generates structured summaries for legal documents.',
    header,
    metaStr,
    'Document:',
    content,
  ].join('\n');
}

function systemInstructions(mode) {
  if (mode === 'short') {
    return 'Return a concise summary (1-2 sentences) and 3-5 key points.';
  }
  return 'Return a detailed summary with background, key arguments, and conclusion as structured fields.';
}

module.exports = {
  buildSummaryPrompt,
  systemInstructions,
};
