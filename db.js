const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Wilcashcrop@7477',
  database: 'wiliyam'  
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