import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from '@/schema/index.ts';

export type Database = NodePgDatabase<typeof schema>;

export function createDb(connectionString: string): { db: Database; pool: pg.Pool } {
  const pool = new pg.Pool({ connectionString, max: 10, idleTimeoutMillis: 30_000 });
  // Neon closes idle connections (scale to zero); without a listener that error crashes the process.
  pool.on('error', (error) => console.error('Idle database client failed:', error.message));
  const db = drizzle({ client: pool, schema, casing: 'snake_case' });
  return { db, pool };
}
