const { Router } = require('express');
const {
  getAllPosts,
  getPostsByCategory,
  getPostById,
  createPost,
} = require('../controllers/postsController');
const { getComments } = require('../controllers/commentsController');
const { getSummary } = require('../controllers/reactionsController');

const router = Router();

router.get('/', getAllPosts);
router.get('/category/:name', getPostsByCategory);
router.get('/:id', getPostById);
router.post('/', createPost);

router.get('/:postId/comments', getComments);
router.get('/:postId/reactions', getSummary);

module.exports = router;