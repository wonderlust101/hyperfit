import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import pg from 'pg';
import { assertDirectUrl, migrationsFolder, runMigrations } from '@/migrate.ts';
import { createScratchDatabase } from '@/test-db.ts';

const journal = JSON.parse(readFileSync(join(migrationsFolder, 'meta/_journal.json'), 'utf8')) as {
  entries: unknown[];
};

async function appliedCount(url: string): Promise<number> {
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    const { rows } = await client.query<{ count: string }>(
      'select count(*) from drizzle.__drizzle_migrations',
    );
    return Number(rows[0]?.count);
  } finally {
    await client.end();
  }
}

test('applies every migration to an empty database, and is safe to run twice', async (t) => {
  const scratch = await createScratchDatabase();
  t.after(scratch.drop);

  await runMigrations(scratch.url);
  assert.equal(await appliedCount(scratch.url), journal.entries.length);

  await runMigrations(scratch.url);
  assert.equal(await appliedCount(scratch.url), journal.entries.length);
});

test('refuses a pooled connection string', () => {
  assert.throws(
    () => assertDirectUrl('postgres://u:p@ep-cool-name-pooler.us-west-2.aws.neon.tech/hyperfit'),
    /DATABASE_URL_DIRECT/,
  );
  assert.doesNotThrow(() =>
    assertDirectUrl('postgres://u:p@ep-cool-name.us-west-2.aws.neon.tech/hyperfit'),
  );
});
