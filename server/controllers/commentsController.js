const commentsRepo = require('../repositories/commentsRepo');

async function getComments(req, res, next) {
  try {
    const postId = Number(req.params.postId);

    if (Number.isNaN(postId)) {
      return res.status(400).json({ error: 'Некорректный id поста' });
    }

    const comments = await commentsRepo.getCommentsByPost(postId);
    res.json(comments);
  } catch (err) {
    next(err);
  }
}

async function createComment(req, res, next) {
  try {
    const { user_id, post_id, content } = req.body;

    if (!user_id || !post_id || !content) {
      return res
        .status(400)
        .json({ error: 'Нужны user_id, post_id, content' });
    }

    const comment = await commentsRepo.createComment({
      user_id,
      post_id,
      content,
    });

    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
}

module.exports = { getComments, createComment };