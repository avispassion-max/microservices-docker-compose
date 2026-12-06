const express = require('express');
const app = express();
const PORT = process.env.PORT || 3003;

const services = {
  users: process.env.USER_SERVICE_URL || 'http://localhost:3000',
  products: process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001',
  orders: process.env.ORDER_SERVICE_URL || 'http://localhost:3002'
};

async function proxyGet(path, baseUrl, res) {
  try {
    const upstream = await fetch(`${baseUrl}${path}`);
    const body = await upstream.text();
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'application/json').send(body);
  } catch (error) {
    res.status(502).json({ error: 'Upstream service unavailable', details: error.message });
  }
}

app.get('/health', (_req, res) => res.json({ service: 'gateway-service', status: 'ok' }));
app.get('/api/users', (_req, res) => proxyGet('/users', services.users, res));
app.get('/api/products', (_req, res) => proxyGet('/products', services.products, res));
app.get('/api/orders', (_req, res) => proxyGet('/orders', services.orders, res));

app.listen(PORT, '0.0.0.0', () => console.log(`Gateway service running on ${PORT}`));
