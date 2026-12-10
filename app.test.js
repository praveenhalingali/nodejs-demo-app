
const test = require('node:test');
const assert = require('node:assert');
const express = require('express');

test('Express application should respond successfully', async () => {
    const app = express();

    app.get('/', (req, res) => {
        res.send('Welcome to my Node.js application');
    });

    const server = app.listen(0);

    try {
        const port = server.address().port;
        const response = await fetch(`http://localhost:${port}/`);

        assert.strictEqual(response.status, 200);

        const body = await response.text();

        assert.strictEqual(
            body,
            'Welcome to my Node.js application'
        );
    } finally {
        server.close();
    }
});
