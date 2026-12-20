const reactionsRepo = require('../repositories/reactionsRepo');

async function addReaction(req, res, next) {
  try {
    const { user_id, post_id, type_id } = req.body;

    if (!user_id || !post_id || !type_id) {
      return res
        .status(400)
        .json({ error: 'Нужны user_id, post_id, type_id' });
    }

    const reaction = await reactionsRepo.addReaction({
      user_id,
      post_id,
      type_id,
    });

    res.status(201).json(reaction);
  } catch (err) {
    next(err);
  }
}

async function getSummary(req, res, next) {
  try {
    const postId = Number(req.params.postId);

    if (Number.isNaN(postId)) {
      return res.status(400).json({ error: 'Некорректный id поста' });
    }

    const summary = await reactionsRepo.getReactionsSummary(postId);
    res.json(summary);
  } catch (err) {
    next(err);
  }
}

async function deleteReaction(req, res, next) {
  try {
    const reactionId = Number(req.params.id);

    if (Number.isNaN(reactionId)) {
      return res.status(400).json({ error: 'Некорректный id реакции' });
    }

    const deleted = await reactionsRepo.deleteReaction(reactionId);

    if (!deleted) {
      return res.status(404).json({ error: 'Реакция не найдена' });
    }

    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

module.exports = { addReaction, getSummary, deleteReaction };