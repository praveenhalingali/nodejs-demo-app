const express = require('express');

const app = express();

app.use(express.json());

// Temporary storage
let users = [];

// Home page
app.get('/', (req, res) => {
    res.send('Welcome to Node.js Demo Application!');
});

// About page
app.get('/about', (req, res) => {
    res.send('This is a Node.js application for CI/CD.');
});

// POST API - Register user
app.post('/register', (req, res) => {
    const user = req.body;
    users.push(user);
    res.send('User registered successfully: ' + user.name);
});

// GET API - Display all users
app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});