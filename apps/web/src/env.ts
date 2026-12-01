import { z } from 'zod';

const envSchema = z.object({
  API_URL: z.url().default('http://localhost:4000'),
});

export type Env = z.infer<typeof envSchema>;

/** Throws with every problem listed, so a misconfigured app refuses to start. */
export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    throw new Error(`Invalid environment variables:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const env = parseEnv(process.env);
