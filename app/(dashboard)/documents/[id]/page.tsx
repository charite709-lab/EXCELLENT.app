// Document detail page placeholder (non-executable in this repository without a Next.js runtime)
// Shows how the UI would look and interact with the summary API.

import type { SummaryMode } from '../../../api/documents/[id]/summary/route';

export default function DocumentDetailPage({ params }: { params: { id: string } }) {
  async function regenerate(mode: SummaryMode) {
    await fetch(`/api/documents/${params.id}/summary`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ mode }),
    });
  }

  return (
    <div className="container">
      <h1>Document {params.id}</h1>
      {/* Source metadata and extraction preview would be rendered here */}
      {/* Summary UI components would be composed here */}
      <div>Summary will appear here. Use the toolbar to regenerate.</div>
      <button onClick={() => regenerate('court')}>Regenerate court</button>
      <button onClick={() => regenerate('détaillé')}>Regenerate détaillé</button>
    </div>
  );
}
