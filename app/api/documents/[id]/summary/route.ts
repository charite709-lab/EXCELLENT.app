// Next.js route placeholder for type presence in this repository.
// The runtime logic is implemented in the sibling route.js for compatibility with Node without a build step.
// Export a POST stub to satisfy potential framework checks.

export type SummaryMode = 'court' | 'détaillé' | 'short' | 'detailed';

export async function POST() {
  return new Response(JSON.stringify({ ok: false, error: 'Not running in Next.js runtime in this repo' }), {
    status: 501,
    headers: { 'content-type': 'application/json' },
  });
}
