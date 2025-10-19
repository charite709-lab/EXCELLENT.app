import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function checkDbConnectivity() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return { connected: false, reason: 'DATABASE_URL not configured' } as const;
  }

  try {
    // Dynamic import to ensure it's only loaded on the server
    const { Client } = await import('pg');
    const sslEnabled = (process.env.DATABASE_SSL || '').toLowerCase() === 'true';

    const client = new Client({
      connectionString: url,
      ssl: sslEnabled ? { rejectUnauthorized: false } : undefined
    });

    // Add a 3 second timeout around the connection+query
    const timeout = new Promise((_resolve, reject) => {
      const id = setTimeout(() => {
        clearTimeout(id);
        reject(new Error('timeout'));
      }, 3000);
    });

    const doQuery = (async () => {
      await client.connect();
      const res = await client.query('SELECT 1 as ok');
      await client.end();
      return res?.rows?.[0]?.ok === 1;
    })();

    const ok = await Promise.race([doQuery, timeout]).catch(() => false);

    return { connected: ok } as const;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'unknown error';
    return { connected: false, reason: msg } as const;
  }
}

export async function GET() {
  const gitSha =
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.GITHUB_SHA ||
    process.env.COMMIT_SHA ||
    process.env.SOURCE_VERSION ||
    'unknown';

  const db = await checkDbConnectivity();

  return NextResponse.json(
    {
      status: 'ok',
      gitSha,
      db,
      serverTime: new Date().toISOString()
    },
    { status: 200 }
  );
}
