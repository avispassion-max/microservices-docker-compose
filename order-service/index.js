const express = require('express');
const app = express();
const PORT = process.env.PORT || 3002;

const orders = [
  { id: 1001, userId: 1, productId: 101, quantity: 1, status: 'PLACED' },
  { id: 1002, userId: 2, productId: 102, quantity: 2, status: 'SHIPPED' }
];

app.get('/health', (_req, res) => res.json({ service: 'order-service', status: 'ok' }));
app.get('/orders', (_req, res) => res.json(orders));
app.listen(PORT, '0.0.0.0', () => console.log(`Order service running on ${PORT}`));
