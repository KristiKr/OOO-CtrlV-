const { Router } = require('express');
const {
  addReaction,
  deleteReaction,
} = require('../controllers/reactionsController');

const router = Router();

router.post('/', addReaction);
router.delete('/:id', deleteReaction);

module.exports = router;