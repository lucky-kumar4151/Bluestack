import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'company_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Test connection asynchronously
(async () => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Database connected successfully');
    console.log(`   Database: ${process.env.DB_NAME || 'company_db'}`);
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}`);
  } catch (err) {
    console.error('❌ Database connection error:', err.message);
    console.error('   Please check:');
    console.error('   1. PostgreSQL is running');
    console.error('   2. Database exists: ' + (process.env.DB_NAME || 'company_db'));
    console.error('   3. Credentials in .env are correct');
    console.error('   4. Database schema is imported');
  }
})();

export default pool;

