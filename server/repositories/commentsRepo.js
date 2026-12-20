const pool = require('../pool');

async function getCommentsByPost(postId) {
  const { rows } = await pool.query(
    `SELECT c.comments_id,
            c.post_id,
            c.user_id,
            c.content,
            c.created_at,
            u.username,
            u.name
     FROM comments c
     JOIN users u ON u.users_id = c.user_id
     WHERE c.post_id = $1
     ORDER BY c.created_at ASC NULLS LAST, c.comments_id ASC`,
    [postId]
  );
  return rows;
}

async function createComment({ user_id, post_id, content }) {
  const { rows } = await pool.query(
    `INSERT INTO comments (user_id, post_id, content, created_at)
     VALUES ($1, $2, $3, NOW())
     RETURNING *`,
    [user_id, post_id, content]
  );
  return rows[0];
}

module.exports = { getCommentsByPost, createComment };