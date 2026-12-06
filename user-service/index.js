const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const users = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com' },
  { id: 2, name: 'Priya Patel', email: 'priya@example.com' }
];

app.get('/health', (_req, res) => res.json({ service: 'user-service', status: 'ok' }));
app.get('/users', (_req, res) => res.json(users));
app.listen(PORT, '0.0.0.0', () => console.log(`User service running on ${PORT}`));
