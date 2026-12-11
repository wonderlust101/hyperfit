import { beforeEach, describe, expect, it } from 'vitest';

import { useApi } from './api.js';

const newUser = { firstName: 'Test', lastName: 'User', email: 'test@example.com', password: 'not-asserted' };

describe('user routes', () => {
    const api = useApi();
    const users = () => api.db().collection('users');

    beforeEach(async () => {
        await users().deleteMany({});
    });

    it('creates a user inside a transaction', async () => {
        const response = await api.request().post('/users').send(newUser);

        expect(response.status).toBe(201);
        expect(response.body.message).toBe('User created');
        expect(await users().countDocuments({ email: newUser.email })).toBe(1);
    });

    it('answers 404 when there are no users', async () => {
        const response = await api.request().get('/users');

        expect(response.status).toBe(404);
        expect(response.body).toEqual({ message: 'No users found' });
    });

    // Login calls this; only status and length are pinned (the body holds passwords, HWA-35).
    it('lists every user', async () => {
        await users().insertOne({ ...newUser });

        const response = await api.request().get('/users');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
    });
});
