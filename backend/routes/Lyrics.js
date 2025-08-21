const express = require('express');
const router = express.Router();
const LyricsController = require('../controllers/LyricsController');

router.get('', LyricsController.index);
router.post('', LyricsController.store);

module.exports = router;