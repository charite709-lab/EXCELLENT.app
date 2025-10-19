import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_SENTRY_DSN: z
    .string()
    .url({ message: 'NEXT_PUBLIC_SENTRY_DSN must be a valid URL' })
    .optional()
    .or(z.literal('')),
  SENTRY_DSN: z
    .string()
    .url({ message: 'SENTRY_DSN must be a valid URL' })
    .optional()
    .or(z.literal('')),
  SENTRY_AUTH_TOKEN: z.string().optional(),
  SENTRY_ORG: z.string().optional(),
  SENTRY_PROJECT: z.string().optional(),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  const formatted = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('\n');
  // Throw on schema mistakes (e.g., malformed URLs), but not on missing DSNs.
  throw new Error(`Invalid environment variables:\n${formatted}`);
}

export const env = parsed.data;

// Warn if production runtime is missing Sentry DSNs (skip in CI to avoid failing builds)
if (env.NODE_ENV === 'production' && process.env.CI !== 'true') {
  const missing: string[] = [];
  if (!env.SENTRY_DSN) missing.push('SENTRY_DSN');
  if (!env.NEXT_PUBLIC_SENTRY_DSN) missing.push('NEXT_PUBLIC_SENTRY_DSN');
  if (missing.length) {
    // eslint-disable-next-line no-console
    console.warn(
      `Warning: Missing Sentry DSN env var(s) in production: ${missing.join(', ')}. Events will not be sent.`
    );
  }
}
