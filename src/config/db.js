
const { Pool } = require('pg');
require('dotenv').config();

// Create a PostgreSQL connection pool
const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Check database connection
pool.on('connect', () => {
  console.log('Connected to PostgreSQL');
});

// Handle unexpected database errors
pool.on('error', (err) => {
  console.error('Unexpected database error:', err);
});

module.exports = pool;
