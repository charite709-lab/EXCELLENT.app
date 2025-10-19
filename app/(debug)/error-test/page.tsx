import { notFound } from 'next/navigation';
import { TriggerErrorButton } from './TriggerErrorButton';

function isProd() {
  return process.env.NODE_ENV === 'production';
}

export default function ErrorTestPage() {
  if (isProd()) notFound();
  return (
    <main style={{ padding: 24 }}>
      <h1>Sentry Error Test</h1>
      <p>Use the button below to throw an error and verify Sentry captures it.</p>
      <TriggerErrorButton />
    </main>
  );
}
