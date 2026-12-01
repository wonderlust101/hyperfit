import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseEnv } from '#/env.ts';

test('fills in defaults', () => {
  assert.deepEqual(parseEnv({}), { NODE_ENV: 'development', PORT: 4000 });
});

test('reads PORT as a number', () => {
  assert.equal(parseEnv({ PORT: '8080' }).PORT, 8080);
});

test('rejects bad values with every problem listed', () => {
  assert.throws(
    () => parseEnv({ PORT: 'abc', NODE_ENV: 'staging' }),
    (error: Error) => error.message.includes('PORT') && error.message.includes('NODE_ENV'),
  );
});
