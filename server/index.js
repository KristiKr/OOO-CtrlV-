const app = require('./app');
const pool = require('./pool');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await pool.query('SELECT 1');
    console.log('PostgreSQL connected');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`http://localhost:${PORT}/`);
    });
  } catch (err) {
    console.error('Ошибка подключения к PostgreSQL:', err.message);
    console.error('Проверь pool.js: database, user, password, host, port');
    process.exit(1);
  }
}

start();