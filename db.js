const mysql = require('mysql2/promise');

const isRailwayOrSsl =
  process.env.DB_SSL === 'true' ||
  (process.env.DB_HOST && process.env.DB_HOST.includes('rlwy.net'));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'railway',
  waitForConnections: true,
  connectionLimit: 10,
  ...(isRailwayOrSsl ? { ssl: { rejectUnauthorized: false } } : {})
});

module.exports = pool;

pool.getConnection()
  .then(conn => {
    console.log('[MYSQL] Connected successfully!');
    conn.release();
  })
  .catch(err => {
    console.error('[MYSQL ERROR] Connection failed:', err.message);
  });