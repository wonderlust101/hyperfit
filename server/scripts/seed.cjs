const path = require('node:path');
const { ObjectId } = require('mongodb');
const { connectToServer, getDb, closeConnection } = require('../connect.cjs');

const DATA_DIR = path.join(__dirname, '..', 'Data');

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', 'mongo']);

// The seed deletes collections, so it only ever runs against a local or Docker database.
function assertLocalUri(uri) {
    if (!uri)
        throw new Error('MONGODB_URI is not set');

    let hostname;

    try {
        hostname = new URL(uri).hostname;
    } catch {
        hostname = '';
    }

    if (!LOCAL_HOSTS.has(hostname))
        throw new Error('Refusing to seed a non-local database');
}

function readExport(name) {
    return require(path.join(DATA_DIR, `${name}_export.json`)).map((doc) => ({ ...doc, _id: new ObjectId(doc._id) }));
}

async function seed(db) {
    const exercises = readExport('exercises');
    const routines = readExport('routines');

    // deleteMany rather than drop: drop throws on a collection that doesn't exist yet.
    await Promise.all(['exercises', 'routines', 'counters'].map((name) => db.collection(name).deleteMany({})));
    await db.collection('exercises').insertMany(exercises);
    await db.collection('routines').insertMany(routines);
    await db.collection('counters').updateOne(
        { _id: 'routineId' },
        { $set: { value: Math.max(...routines.map((routine) => routine.id)) } },
        { upsert: true },
    );

    return { exercises: exercises.length, routines: routines.length };
}

async function main() {
    require('dotenv').config();
    assertLocalUri(process.env.MONGODB_URI);
    await connectToServer();

    try {
        const counts = await seed(getDb());

        console.log(`Seeded ${counts.exercises} exercises and ${counts.routines} routines`);
    } finally {
        await closeConnection();
    }
}

if (require.main === module) {
    main().catch((error) => {
        console.error('Seed failed:', error.message);
        process.exit(1);
    });
}

module.exports = { seed, assertLocalUri };
