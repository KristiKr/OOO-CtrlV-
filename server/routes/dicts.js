const { Router } = require('express');
const {
  getCategories,
  getReactionTypes,
} = require('../controllers/dictsController');

const router = Router();

router.get('/categories', getCategories);
router.get('/types', getReactionTypes);

module.exports = router;