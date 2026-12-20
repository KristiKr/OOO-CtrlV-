const { Router } = require('express');
const {
  getAllUsers,
  register,
  login,
  getActivity,
  getUserPosts,
} = require('../controllers/usersController');

const router = Router();

router.get('/', getAllUsers);
router.post('/register', register);
router.post('/login', login);
router.get('/:username/activity', getActivity);
router.get('/:id/posts', getUserPosts);

module.exports = router;