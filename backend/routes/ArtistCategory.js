const express = require('express');
const router = express.Router();
const ArtistCategoryController = require('../controllers/ArtistCategoryController');

router.get('', ArtistCategoryController.index);
router.post('', ArtistCategoryController.store);

module.exports = router;