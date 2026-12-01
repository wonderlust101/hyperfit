import type { ExtractTablesWithRelations } from 'drizzle-orm';
import type { NodePgQueryResultHKT } from 'drizzle-orm/node-postgres';
import type { PgTransaction } from 'drizzle-orm/pg-core';
import { createDb, type Database } from './client.ts';
import type * as schema from './schema/index.ts';

export type Transaction = PgTransaction<
  NodePgQueryResultHKT,
  typeof schema,
  ExtractTablesWithRelations<typeof schema>
>;

export type Seed = { name: string; run(tx: Transaction): Promise<void> };

// Run in this order: reference data (HF-44), premade routines, then the demo account.
// Every seed must be safe to run again.
export const seeds: Seed[] = [];

/** Runs every seed in one transaction, so a failure leaves the database as it was. */
export async function runSeeds(db: Database, list: Seed[]): Promise<void> {
  await db.transaction(async (tx) => {
    for (const seed of list) {
      console.log(`Seeding ${seed.name}`);
      await seed.run(tx);
    }
  });
}

if (import.meta.main) {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  const { db, pool } = createDb(url);
  try {
    await runSeeds(db, seeds);
  } finally {
    await pool.end();
  }
}
