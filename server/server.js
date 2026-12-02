require('dotenv').config();
const cors = require('cors');
const express = require('express');
const connectDB = require('./config/db');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
});

async function startServer() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is required in the server environment.');
    }
    await connectDB();
    app.listen(port, () => {
      console.log(`API server listening on port ${port}.`);
    });
  } catch (error) {
    console.error('Unable to start the API server:', error);
    process.exitCode = 1;
  }
}

startServer();
