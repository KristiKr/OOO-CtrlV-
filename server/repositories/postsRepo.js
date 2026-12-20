const pool = require('../pool');

async function getAllPosts() {
  const { rows } = await pool.query(`
    SELECT p.posts_id,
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
    ORDER BY p.created_at DESC NULLS LAST
  `);
  return rows;
}

async function getPostsByCategory(categoryName) {
  const { rows } = await pool.query(`
    SELECT p.posts_id,
           p.title,
           p.content,
           p.created_at,
           p.author_username,
           p.category_name,
           COALESCE(s.reactions_count, 0)::int AS reactions_count,
           COALESCE(s.comments_count, 0)::int AS comments_count
    FROM get_posts_by_category($1) p
    LEFT JOIN v_post_stats s ON s.posts_id = p.posts_id
  `, [categoryName]);
  return rows;
}

async function getPostById(postId) {
  const postResult = await pool.query(
    `SELECT p.posts_id,
            p.title,
            p.content,
            p.created_at,
            p.author_username,
            p.author_name,
            p.category_name
     FROM v_posts_with_author_and_category p
     WHERE p.posts_id = $1`,
    [postId]
  );

  if (postResult.rows.length === 0) return null;

  const statsResult = await pool.query(
    'SELECT * FROM get_post_stats($1)',
    [postId]
  );

  const reactionsResult = await pool.query(
    `SELECT t.type_id, t.name, COUNT(r.reactions_id)::int AS count
     FROM type t
     LEFT JOIN reactions r
       ON r.type_id = t.type_id AND r.post_id = $1
     GROUP BY t.type_id, t.name
     ORDER BY t.type_id`,
    [postId]
  );

  return {
    ...postResult.rows[0],
    stats: statsResult.rows[0] || null,
    reaction_breakdown: reactionsResult.rows,
  };
}

async function createPost({ user_id, category_id, title, content }) {
  const { rows } = await pool.query(
    `INSERT INTO posts (user_id, category_id, title, content, created_at)
     VALUES ($1, $2, $3, $4, NOW())
     RETURNING *`,
    [user_id, category_id, title, content]
  );
  return rows[0];
}

module.exports = {
  getAllPosts,
  getPostsByCategory,
  getPostById,
  createPost,
};