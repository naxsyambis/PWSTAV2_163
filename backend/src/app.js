require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());

// ✅ CORS CONFIG (AMAN & RAPI)
app.use(cors({
  origin: 'http://localhost:4000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// routes
app.use('/auth', require('./routes/auth.routes'));
app.use('/admin', require('./routes/admin.routes'));
app.use('/music', require('./routes/music.routes'));

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
