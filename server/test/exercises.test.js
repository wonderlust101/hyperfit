import { beforeEach, describe, expect, it } from 'vitest';

import { useApi } from './api.js';

describe('exercise routes', () => {
    const api = useApi();

    beforeEach(async () => {
        await api.db().collection('exercises').deleteMany({});
    });

    it('answers 404 when there are no exercises (today\'s quirk)', async () => {
        const response = await api.request().get('/exercises');

        expect(response.status).toBe(404);
        expect(response.body).toEqual({ message: 'No exercises found' });
    });

    it('lists every exercise', async () => {
        await api.db().collection('exercises').insertMany([{ id: 1, name: 'A' }, { id: 7, name: 'B' }]);

        const response = await api.request().get('/exercises');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);
    });

    it('finds one exercise by its numeric id', async () => {
        await api.db().collection('exercises').insertMany([{ id: 1, name: 'A' }, { id: 7, name: 'B' }]);

        const response = await api.request().get('/exercises/7');

        expect(response.status).toBe(200);
        expect(response.body.name).toBe('B');
    });

    it('answers 404 for an unknown id', async () => {
        const response = await api.request().get('/exercises/999');

        expect(response.status).toBe(404);
        expect(response.body).toEqual({ message: 'Exercise not found' });
    });
});
