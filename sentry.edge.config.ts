import * as Sentry from '@sentry/nextjs';
import { env } from './lib/env';

Sentry.init({
  dsn: env.NEXT_PUBLIC_SENTRY_DSN || undefined,
  environment: process.env.VERCEL_ENV || env.NODE_ENV,
  tracesSampleRate: 1.0,
});
