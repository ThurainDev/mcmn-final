const express = require('express');
const router = express.Router();
const SongCategoryController = require('../controllers/SongCategoryController');

router.get('', SongCategoryController.index);
router.post('', SongCategoryController.store);

module.exports = router;