import { createDb } from '@hyperfit/db';
import { createApp } from '@/app.ts';
import { parseEnv } from '@/env.ts';

const env = parseEnv(process.env);
const { pool } = createDb(env.DATABASE_URL);

// Refuse to start without a database, instead of failing every request later
try {
  await pool.query('select 1');
} catch (error) {
  console.error('Cannot reach the database:', (error as Error).message);
  process.exit(1);
}

createApp().listen(env.PORT, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${env.PORT}`);
});
