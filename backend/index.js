const mongoose = require('mongoose');
const connectToMongo = require('./db');
const express = require('express');
var cors = require('cors');

connectToMongo();

const app = express();
const port = 5000;

// ✅ FIX: Enable CORS for frontend requests
app.use(cors());

app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(port, () => {
  console.log(`iNotebook backend listening on http://localhost:${port}`);
});
