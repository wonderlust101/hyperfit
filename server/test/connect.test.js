import { createRequire } from 'node:module';
import { afterAll, afterEach, describe, expect, it } from 'vitest';

import { startMemoryDb } from './memory-db.js';

const require = createRequire(import.meta.url);
const { connectToServer, getDb, closeConnection } = require('../connect.cjs');

describe('connectToServer', () => {
    const savedUri = process.env.MONGODB_URI;
    let memoryDb;

    afterEach(async () => {
        await closeConnection();

        // Assigning undefined would store the string "undefined".
        if (savedUri === undefined)
            delete process.env.MONGODB_URI;
        else
            process.env.MONGODB_URI = savedUri;
    });

    afterAll(async () => {
        await memoryDb?.stop();
    });

    it('rejects when MONGODB_URI is not set', async () => {
        delete process.env.MONGODB_URI;

        await expect(connectToServer()).rejects.toThrow('MONGODB_URI is not set');
    });

    it('rejects when the database cannot be reached', async () => {
        await expect(connectToServer({ uri: 'mongodb://127.0.0.1:1/?serverSelectionTimeoutMS=300' })).rejects.toThrow();
    });

    it('connects to the Gym_App database by default', async () => {
        memoryDb = await startMemoryDb();

        await connectToServer({ uri: memoryDb.uri });

        expect(getDb().databaseName).toBe('Gym_App');
    });
});
