const pool = require('../pool');

async function addReaction({ user_id, post_id, type_id }) {
  const { rows } = await pool.query(
    `INSERT INTO reactions (user_id, post_id, type_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [user_id, post_id, type_id]
  );
  return rows[0];
}

async function getReactionsSummary(postId) {
  const { rows } = await pool.query(
    `SELECT t.type_id, t.name, COUNT(r.reactions_id)::int AS count
     FROM type t
     LEFT JOIN reactions r
       ON r.type_id = t.type_id AND r.post_id = $1
     GROUP BY t.type_id, t.name
     ORDER BY t.type_id`,
    [postId]
  );
  return rows;
}

async function deleteReaction(reactionId) {
  const { rowCount } = await pool.query(
    'DELETE FROM reactions WHERE reactions_id = $1',
    [reactionId]
  );
  return rowCount > 0;
}

module.exports = { addReaction, getReactionsSummary, deleteReaction };