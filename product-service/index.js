const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

const products = [
  { id: 101, name: 'Laptop', price: 55000 },
  { id: 102, name: 'Headphones', price: 2500 }
];

app.get('/health', (_req, res) => res.json({ service: 'product-service', status: 'ok' }));
app.get('/products', (_req, res) => res.json(products));
app.listen(PORT, '0.0.0.0', () => console.log(`Product service running on ${PORT}`));
