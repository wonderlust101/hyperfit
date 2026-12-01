import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sql } from 'drizzle-orm';
import { createDb } from './client.ts';
import { runSeeds, type Seed } from './seed.ts';
import { createScratchDatabase } from './test-db.ts';

const insert = (name: string): Seed => ({
  name,
  run: async (tx) => {
    await tx.execute(sql`insert into seeded (name) values (${name})`);
  },
});

async function setUp(t: { after: (fn: () => Promise<void>) => void }) {
  const scratch = await createScratchDatabase();
  const { db, pool } = createDb(scratch.url);
  t.after(async () => {
    await pool.end();
    await scratch.drop();
  });
  await db.execute(sql`create table seeded (position serial, name text)`);
  const names = async () =>
    (await db.execute<{ name: string }>(sql`select name from seeded order by position`)).rows.map(
      (row) => row.name,
    );
  return { db, names };
}

test('runs seeds in the order given', async (t) => {
  const { db, names } = await setUp(t);

  await runSeeds(db, [insert('reference'), insert('routines'), insert('demo')]);

  assert.deepEqual(await names(), ['reference', 'routines', 'demo']);
});

test('keeps nothing when one seed fails', async (t) => {
  const { db, names } = await setUp(t);
  const failing: Seed = {
    name: 'broken',
    run: async () => {
      throw new Error('bad seed');
    },
  };

  await assert.rejects(runSeeds(db, [insert('reference'), failing]), /bad seed/);

  assert.deepEqual(await names(), []);
});
