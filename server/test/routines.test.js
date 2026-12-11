import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';

import { useApi } from './api.js';

const [exportedRoutine] = JSON.parse(readFileSync(new URL('../Data/routines_export.json', import.meta.url), 'utf8'));
const { _id, id, ...exportedFields } = exportedRoutine;

// The exported routine fails the API's own validation: it has no warmups.breakDuration (data quirk, HWA-39).
const newRoutine = { ...exportedFields, exercises: { ...exportedFields.exercises, warmups: { ...exportedFields.exercises.warmups, breakDuration: 0 } } };

describe('routine routes', () => {
    const api = useApi();
    const routines = () => api.db().collection('routines');

    beforeEach(async () => {
        await routines().deleteMany({});
        await api.db().collection('counters').deleteMany({});
    });

    it('lists every routine', async () => {
        await routines().insertMany([{ id: 0, name: 'R0' }, { id: 1, name: 'R1' }]);

        const response = await api.request().get('/routines');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);
    });

    it('finds one routine by its numeric id', async () => {
        await routines().insertMany([{ id: 0, name: 'R0' }, { id: 1, name: 'R1' }]);

        const response = await api.request().get('/routines/1');

        expect(response.status).toBe(200);
        expect(response.body.name).toBe('R1');
    });

    it('answers 404, not 400, for a non-numeric id', async () => {
        const response = await api.request().get('/routines/abc');

        expect(response.status).toBe(404);
        expect(response.body).toEqual({ message: 'Routine not found' });
    });

    it('creates a routine with the next id from the counter', async () => {
        await api.db().collection('counters').insertOne({ _id: 'routineId', value: 4 });

        const response = await api.request().post('/routines').send(newRoutine);

        expect(response.status).toBe(201);
        expect(response.body.message).toBe('Routine created successfully');
        expect(await routines().findOne({ name: newRoutine.name })).toMatchObject({ id: 5 });
    });

    it('rejects a routine that fails validation', async () => {
        const response = await api.request().post('/routines').send({});

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Validation failed');
        expect(response.body.errors.length).toBeGreaterThan(0);
    });

    it('deletes a routine', async () => {
        await routines().insertOne({ id: 1, name: 'R1' });

        const response = await api.request().delete('/routines/1');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ message: 'Routine deleted successfully' });
        expect(await routines().countDocuments()).toBe(0);
    });

    it('answers 404 when deleting an unknown routine', async () => {
        const response = await api.request().delete('/routines/999');

        expect(response.status).toBe(404);
        expect(response.body).toEqual({ message: 'Routine not found' });
    });
});
