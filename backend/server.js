require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');

const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

// Test Route
app.get('/', (req, res) => {
  res.send('News Aggregator API is running...');
});

// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
