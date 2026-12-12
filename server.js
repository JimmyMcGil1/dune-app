const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Front-end origins allowed to call this API (scheme + host + port must match exactly).
// Override with e.g. CORS_ORIGIN="http://localhost:8081,http://192.168.1.20:8080"
const ALLOWED_ORIGINS = (
  process.env.CORS_ORIGIN || 'http://localhost:8080,http://127.0.0.1:8080'
).split(',');

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  next();
});

// In-memory "database" for now. Swap for a real DB later.
const cast = [
  { id: 1, name: 'Timothée Chalamet', role: 'Paul Atreides' },
  { id: 2, name: 'Zendaya', role: 'Chani' },
  { id: 3, name: 'Florence Pugh', role: 'Princess Irulan' },
  { id: 4, name: 'Anya Taylor-Joy', role: 'Alia' },
  { id: 5, name: 'Robert Pattinson', role: 'Scytale' },
  { id: 6, name: 'Jason Momoa', role: 'Hayt' },
  { id: 7, name: 'Josh Brolin', role: 'Gurney Halleck' },
  { id: 8, name: 'Charlotte Rampling', role: 'Reverend Mother Mohiam' },
];

app.get('/api/cast', (req, res) => {
  res.json(cast);
});

app.get('/api/cast/:id', (req, res) => {
  const member = cast.find((c) => c.id === Number(req.params.id));
  if (!member) {
    return res.status(404).json({ error: 'Cast member not found' });
  }
  res.json(member);
});

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
  console.log(`Allowed origins: ${ALLOWED_ORIGINS.join(', ')}`);
});
