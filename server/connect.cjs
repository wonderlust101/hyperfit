const { MongoClient, ServerApiVersion } = require('mongodb');

let database;
let mongoClient;

module.exports = {
    connectToServer: async ({ uri = process.env.MONGODB_URI, dbName = process.env.MONGODB_DB ?? 'Gym_App' } = {}) => {
        if (!uri)
            throw new Error('MONGODB_URI is not set');

        // Stable API v1, as the school version used with Atlas.
        const client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            },
        });

        try {
            await client.connect();
        } catch (error) {
            await client.close();
            throw error;
        }

        database = client.db(dbName);
        mongoClient = client;
        console.log('Successfully connected to MongoDB');
    },

    getDb: () => {
        if (!database)
            throw new Error('Database not initialized. Call connectToServer first.');

        return database;
    },

    getClient: () => {
        if (!mongoClient)
            throw new Error('Client not initialized. Call connectToServer first.');

        return mongoClient;
    },

    closeConnection: async () => {
        if (mongoClient) {
            await mongoClient.close();
            database = null;
            mongoClient = null;
        }
    },
};
