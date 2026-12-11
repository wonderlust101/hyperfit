const cors = require('cors');
const express = require('express');
const users = require('./userRoutes.cjs');
const exercises = require('./exerciseRoutes.cjs');
const routines = require('./routinesRoutes.cjs');
const userData = require('./userDataRoutes.cjs');

// Builds the Express app without listening, so tests can drive it with supertest.
function createApp() {
    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(users);
    app.use(exercises);
    app.use(routines);
    app.use(userData);

    return app;
}

module.exports = { createApp };
