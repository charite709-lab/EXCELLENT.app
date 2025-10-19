import 'dotenv/config';
import { z } from 'zod';

const EnvSchema = z.object({
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MOCK: z
    .union([z.literal('0'), z.literal('1')])
    .optional()
    .default(process.env.OPENAI_API_KEY ? '0' : '1'),
  RATE_LIMIT_RPM: z
    .preprocess((v) => (v == null || v === '' ? '20' : v), z.coerce.number().int().positive())
    .default(20),
  DATABASE_URL: z.string().default('file:./dev.db'),
});

export type Env = z.infer<typeof EnvSchema>;

export const env: Env = EnvSchema.parse({
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  OPENAI_MOCK: process.env.OPENAI_MOCK,
  RATE_LIMIT_RPM: process.env.RATE_LIMIT_RPM,
  DATABASE_URL: process.env.DATABASE_URL,
});

export const isMockMode = env.OPENAI_MOCK === '1' || !env.OPENAI_API_KEY;
