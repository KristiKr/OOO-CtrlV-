const postsRepo = require('../repositories/postsRepo');

async function getAllPosts(req, res, next) {
  try {
    const posts = await postsRepo.getAllPosts();
    res.json(posts);
  } catch (err) {
    next(err);
  }
}

async function getPostsByCategory(req, res, next) {
  try {
    const { name } = req.params;
    const posts = await postsRepo.getPostsByCategory(name);
    res.json(posts);
  } catch (err) {
    next(err);
  }
}

async function getPostById(req, res, next) {
  try {
    const postId = Number(req.params.id);

    if (Number.isNaN(postId)) {
      return res.status(400).json({ error: 'Некорректный id поста' });
    }

    const post = await postsRepo.getPostById(postId);

    if (!post) {
      return res.status(404).json({ error: 'Пост не найден' });
    }

    res.json(post);
  } catch (err) {
    next(err);
  }
}

async function createPost(req, res, next) {
  try {
    const { user_id, category_id, title, content } = req.body;

    if (!user_id || !category_id || !title || !content) {
      return res
        .status(400)
        .json({ error: 'Нужны user_id, category_id, title, content' });
    }

    const post = await postsRepo.createPost({
      user_id,
      category_id,
      title,
      content,
    });

    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllPosts,
  getPostsByCategory,
  getPostById,
  createPost,
};