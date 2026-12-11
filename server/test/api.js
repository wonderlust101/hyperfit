import { createRequire } from 'node:module';
import supertest from 'supertest';
import { afterAll, beforeAll } from 'vitest';

import { startMemoryDb } from './memory-db.js';

const require = createRequire(import.meta.url);
const { connectToServer, closeConnection, getDb } = require('../connect.cjs');
const { createApp } = require('../app.cjs');

// One memory database per test file; call at the top of a describe block.
export function useApi() {
    let memoryDb;

    beforeAll(async () => {
        memoryDb = await startMemoryDb();
        await connectToServer({ uri: memoryDb.uri });
    });

    afterAll(async () => {
        await closeConnection();
        await memoryDb?.stop();
    });

    return { request: () => supertest(createApp()), db: () => getDb() };
}
