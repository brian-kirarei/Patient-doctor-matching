const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  password: 'yourpassword', // replace with your actual PostgreSQL password
  host: 'localhost',
  port: 5432,
  database: 'patient_doctor'
});

pool.connect()
  .then(() => console.log('✅ Database connected'))
  .catch((err) => console.error('❌ Database connection error:', err.message));

module.exports = pool;
