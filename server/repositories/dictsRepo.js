const pool = require('../pool');

async function getCategories() {
  const { rows } = await pool.query(
    'SELECT category_id, name FROM category ORDER BY category_id'
  );
  return rows;
}

async function getReactionTypes() {
  const { rows } = await pool.query(
    'SELECT type_id, name FROM type ORDER BY type_id'
  );
  return rows;
}

module.exports = { getCategories, getReactionTypes };