import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sql } from 'drizzle-orm';
import { createDb } from '@/client.ts';
import { testUrl } from '@/test-db.ts';

test('runs a query through drizzle', async (t) => {
  const { db, pool } = createDb(testUrl());
  t.after(() => pool.end());

  const result = await db.execute<{ one: number }>(sql`select 1 as one`);

  assert.deepEqual(result.rows[0], { one: 1 });
});

test('keeps working after an idle client fails', async (t) => {
  const { db, pool } = createDb(testUrl());
  t.after(() => pool.end());

  pool.emit('error', new Error('terminating connection due to idle timeout'));
  const result = await db.execute<{ one: number }>(sql`select 1 as one`);

  assert.deepEqual(result.rows[0], { one: 1 });
});
