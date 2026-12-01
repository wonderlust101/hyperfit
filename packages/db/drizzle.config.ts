import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/schema/index.ts',
  out: './migrations',
  casing: 'snake_case',
  // Only `generate` is used, which does not connect; `push` is never used.
  dbCredentials: { url: process.env.DATABASE_URL_DIRECT ?? '' },
});
