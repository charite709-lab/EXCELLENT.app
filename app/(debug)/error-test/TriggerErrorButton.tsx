'use client';
import { useState } from 'react';

function Boom() {
  throw new Error('Debug error: This is a test error for Sentry.');
}

export function TriggerErrorButton() {
  const [shouldThrow, setShouldThrow] = useState(false);
  if (shouldThrow) return <Boom /> as never;
  return (
    <button
      type="button"
      onClick={() => setShouldThrow(true)}
      style={{ padding: 12, borderRadius: 6, background: '#ef4444', color: 'white' }}
    >
      Throw an error
    </button>
  );
}
