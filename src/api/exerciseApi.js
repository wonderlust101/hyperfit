import {API_URL} from './config.js';

export const fetchExercises = async () => {
    try {
        const response = await fetch(`${API_URL}/exercises`);

        if (!response.ok) {
            console.error(`Status: ${response.status}`);

            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching exercises:', error);

        return null;
    }
};

export const fetchExerciseById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/exercises/${id}`);

        if (!response.ok) {
            console.error(`Status: ${response.status} - Exercise not found`);

            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching exercise by ID:', error);

        return null;
    }
};

export const createMultiExercise = async (exercises) => {
    const controller = new AbortController();
    const signal = controller.signal;

    try {
        const promises = exercises.map((exercise) =>
            fetch(`${API_URL}/exercises`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(exercise),
                signal,
            }),
        );

        const responses = await Promise.all(promises);

        for (const response of responses) {
            if (!response.ok) {
                console.error(`Failed to create exercise. Status: ${response.status}`);
                controller.abort(); // Abort all remaining requests

                return null;
            }
        }

        return await Promise.all(responses.map((res) => res.json()));
    } catch (error) {
        if (error.name === 'AbortError') {
            console.error('Transaction aborted due to a failure in one of the requests.');
        } else {
            console.error('Error creating multiple exercises:', error);
        }

        return null;
    }
};

export const createMultiExercisesTransaction = async (exercises) => {
    try {
        const response = await fetch(`${API_URL}/exercises/bulk`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(exercises),
        });

        if (!response.ok) {
            console.error(`Status: ${response.status} - Bulk insert failed`);

            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('Error sending multi-exercise data:', error);

        return null;
    }
};
