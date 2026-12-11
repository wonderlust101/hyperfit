import { createRequire } from 'node:module';
import { beforeEach, describe, expect, it } from 'vitest';

import { useApi } from './api.js';

const require = createRequire(import.meta.url);
const { ObjectId } = require('mongodb');

const userID = '67ae371604280cb671acf855';
const entry = { userID, date: '2026-12-11', exerciseID: 3, duration: '4:00', calories: 60 };

describe('user data routes', () => {
    const api = useApi();
    const userData = () => api.db().collection('userData');

    beforeEach(async () => {
        await userData().deleteMany({});
    });

    it('saves a workout entry for a new user', async () => {
        const response = await api.request().post('/userData').send(entry);

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ message: 'Exercise entry added successfully' });
        expect((await userData().findOne({ userID: new ObjectId(userID) }))['2026-12-11']).toHaveLength(1);
    });

    it('appends a second entry on the same date', async () => {
        await api.request().post('/userData').send(entry);
        await api.request().post('/userData').send({ ...entry, exerciseID: 5 });

        expect((await userData().findOne({ userID: new ObjectId(userID) }))['2026-12-11']).toHaveLength(2);
    });

    it('adds a new key for another date', async () => {
        await api.request().post('/userData').send(entry);
        await api.request().post('/userData').send({ ...entry, date: '2026-12-12' });

        const saved = await userData().findOne({ userID: new ObjectId(userID) });

        expect(saved['2026-12-11']).toHaveLength(1);
        expect(saved['2026-12-12']).toHaveLength(1);
    });
});
