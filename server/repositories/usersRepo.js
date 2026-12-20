const pool = require('../pool');

async function findAllUsers() {
  const { rows } = await pool.query(
    'SELECT users_id, username, name FROM users ORDER BY users_id'
  );
  return rows;
}

async function registerUser({ username, name, password }) {
  const { rows } = await pool.query(
    `INSERT INTO users (username, name, password)
     VALUES ($1, $2, $3)
     RETURNING users_id, username, name`,
    [username, name, password]
  );
  return rows[0];
}

async function loginUser({ username, password }) {
  const { rows } = await pool.query(
    `SELECT users_id, username, name
     FROM users
     WHERE username = $1 AND password = $2`,
    [username, password]
  );
  return rows[0] || null;
}

async function getUserActivity(username) {
  const { rows } = await pool.query(
    'SELECT * FROM get_user_activity($1)',
    [username]
  );
  return rows[0] || null;
}

async function getPostsByUser(userId) {
  const { rows } = await pool.query(
    `SELECT p.posts_id,
            p.title,
            p.content,
            p.created_at,
            p.author_username,
            p.author_name,
            p.category_name,
            COALESCE(s.reactions_count, 0)::int AS reactions_count,
            COALESCE(s.comments_count, 0)::int AS comments_count
     FROM v_posts_with_author_and_category p
     LEFT JOIN v_post_stats s ON s.posts_id = p.posts_id
     WHERE p.author_username = (
       SELECT username FROM users WHERE users_id = $1
     )
     ORDER BY p.created_at DESC NULLS LAST`,
    [userId]
  );
  return rows;
}

module.exports = {
  findAllUsers,
  registerUser,
  loginUser,
  getUserActivity,
  getPostsByUser,
};