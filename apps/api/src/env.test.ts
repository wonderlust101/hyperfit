import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseEnv } from '@/env.ts';

const DATABASE_URL = 'postgres://hyperfit:hyperfit@localhost:5432/hyperfit';

test('fills in defaults', () => {
  assert.deepEqual(parseEnv({ DATABASE_URL }), {
    NODE_ENV: 'development',
    PORT: 4000,
    DATABASE_URL,
  });
});

test('reads PORT as a number', () => {
  assert.equal(parseEnv({ DATABASE_URL, PORT: '8080' }).PORT, 8080);
});

test('requires DATABASE_URL', () => {
  assert.throws(() => parseEnv({}), /DATABASE_URL/);
});

test('rejects bad values with every problem listed', () => {
  assert.throws(
    () => parseEnv({ PORT: 'abc', NODE_ENV: 'staging' }),
    (error: Error) => error.message.includes('PORT') && error.message.includes('NODE_ENV'),
  );
});
