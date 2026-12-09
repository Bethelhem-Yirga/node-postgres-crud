
const express = require('express');

const userRoutes = require('./routes/userRoutes');

const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'User API is running'
  });
});

// User API routes
app.use('/api/users', userRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  // PostgreSQL duplicate unique value
  if (err.code === '23505') {
    return res.status(409).json({
      message: 'Email already exists'
    });
  }

  return res.status(500).json({
    message: 'Internal server error'
  });
});

module.exports = app;
