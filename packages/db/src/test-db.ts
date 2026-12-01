import { randomBytes } from 'node:crypto';
import pg from 'pg';

export function testUrl(): string {
  const url = process.env.DATABASE_URL_DIRECT;
  if (!url)
    throw new Error(
      'DATABASE_URL_DIRECT is not set: run the tests with `docker compose run --rm test`',
    );
  return url;
}

/** Creates an empty, throwaway database and returns its URL plus a function that drops it. */
export async function createScratchDatabase(): Promise<{ url: string; drop: () => Promise<void> }> {
  const admin = testUrl();
  const name = `hf_scratch_${randomBytes(6).toString('hex')}`;
  const run = async (sql: string) => {
    const client = new pg.Client({ connectionString: admin });
    await client.connect();
    try {
      await client.query(sql);
    } finally {
      await client.end();
    }
  };
  await run(`create database ${name}`);
  const url = new URL(admin);
  url.pathname = `/${name}`;
  return { url: url.toString(), drop: () => run(`drop database ${name} with (force)`) };
}
