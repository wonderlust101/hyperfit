import { createRequire } from 'node:module';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { startMemoryDb } from './memory-db.js';

const require = createRequire(import.meta.url);
const { ObjectId } = require('mongodb');
const { connectToServer, closeConnection, getDb } = require('../connect.cjs');
const { seed, assertLocalUri } = require('../scripts/seed.cjs');

describe('seed', () => {
    let memoryDb;

    beforeAll(async () => {
        memoryDb = await startMemoryDb();
        await connectToServer({ uri: memoryDb.uri });
    });

    afterAll(async () => {
        await closeConnection();
        await memoryDb?.stop();
    });

    it('loads the exported exercises and routines, and gives the same result when run twice', async () => {
        await seed(getDb());

        const result = await seed(getDb());

        expect(result).toEqual({ exercises: 1986, routines: 5 });
        expect(await getDb().collection('exercises').countDocuments()).toBe(1986);
        expect(await getDb().collection('routines').countDocuments()).toBe(5);
    });

    it('stores _id as ObjectId', async () => {
        const exercise = await getDb().collection('exercises').findOne();

        expect(exercise._id).toBeInstanceOf(ObjectId);
    });

    it('sets the routine id counter to the highest routine id', async () => {
        expect(await getDb().collection('counters').findOne({ _id: 'routineId' })).toEqual({ _id: 'routineId', value: 4 });
    });
});

describe('assertLocalUri', () => {
    it.each([
        'mongodb://localhost:27017/?directConnection=true',
        'mongodb://127.0.0.1:27017',
    ])('accepts %s', (uri) => {
        expect(() => assertLocalUri(uri)).not.toThrow();
    });

    it('accepts the compose host mongo inside a container', () => {
        expect(() => assertLocalUri('mongodb://mongo:27017/?replicaSet=rs0', { inContainer: true })).not.toThrow();
    });

    // Outside a container, a DNS search domain could turn `mongo` into a remote mongo.<company>.
    it('refuses the compose host mongo outside a container', () => {
        expect(() => assertLocalUri('mongodb://mongo:27017/?replicaSet=rs0', { inContainer: false }))
            .toThrow('Refusing to seed a non-local database');
    });

    it.each([
        'mongodb+srv://cluster0.example.mongodb.net/x',
        'mongodb://db.example.com:27017',
        'mongodb://localhost.example.com:27017',
        'mongodb+srv://localhost/x',
        'mongodb://localhost:27017/?proxyHost=db.example.com',
        'mongodb://localhost:27017/?PROXYHOST=db.example.com',
    ])('refuses %s', (uri) => {
        expect(() => assertLocalUri(uri)).toThrow('Refusing to seed a non-local database');
    });

    it('refuses a missing URI', () => {
        expect(() => assertLocalUri(undefined)).toThrow('MONGODB_URI is not set');
    });
});
