import { MongoMemoryReplSet } from 'mongodb-memory-server';

// A one-member replica set: the routes use transactions, which a standalone mongod rejects.
export async function startMemoryDb() {
    const replSet = await MongoMemoryReplSet.create({ replSet: { count: 1, storageEngine: 'wiredTiger' } });

    return { uri: replSet.getUri(), stop: () => replSet.stop() };
}
