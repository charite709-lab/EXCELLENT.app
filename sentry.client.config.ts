import * as Sentry from '@sentry/nextjs';
import { env } from './lib/env';

Sentry.init({
  dsn: env.NEXT_PUBLIC_SENTRY_DSN || undefined,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV || env.NODE_ENV,
  tracesSampleRate: 1.0,
  profilesSampleRate: 1.0,
  // Replay is only available on the client
  // integrations: [Sentry.replayIntegration()],
  // replaysSessionSampleRate: 0.1,
  // replaysOnErrorSampleRate: 1.0,
});
