import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import { healthResponse } from '@hyperfit/contracts';
import { createApp } from '#/app.ts';

test('GET /health answers ok in the shared contract shape', async (t) => {
  const server = createApp().listen(0);
  t.after(() => server.close());
  const { port } = server.address() as AddressInfo;

  const response = await fetch(`http://localhost:${port}/health`);

  assert.equal(response.status, 200);
  assert.deepEqual(healthResponse.parse(await response.json()), { status: 'ok' });
});
