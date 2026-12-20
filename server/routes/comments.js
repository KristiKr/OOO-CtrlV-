const { Router } = require('express');
const { createComment } = require('../controllers/commentsController');

const router = Router();

router.post('/', createComment);

module.exports = router;