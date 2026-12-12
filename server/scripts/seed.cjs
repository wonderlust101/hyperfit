const { existsSync } = require('node:fs');
const path = require('node:path');
const { ObjectId } = require('mongodb');
const { connectToServer, getDb, closeConnection } = require('../connect.cjs');

const DATA_DIR = path.join(__dirname, '..', 'Data');

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

// The seed deletes collections, so it only ever runs against a local or Docker database.
// `mongo` is the compose service name; only trust it inside a container (Docker creates /.dockerenv).
function assertLocalUri(uri, { inContainer = existsSync('/.dockerenv') } = {}) {
    if (!uri)
        throw new Error('MONGODB_URI is not set');

    let url;

    try {
        url = new URL(uri);
    } catch {
        url = null;
    }

    // A local host name is not enough: +srv looks up other hosts, and proxyHost tunnels the connection elsewhere.
    const isLocal = url?.protocol === 'mongodb:' &&
        (LOCAL_HOSTS.has(url.hostname) || (inContainer && url.hostname === 'mongo')) &&
        ![...url.searchParams.keys()].some((key) => key.toLowerCase() === 'proxyhost');

    if (!isLocal)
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
