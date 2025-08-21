const express = require('express');
const router = express.Router();
const AlbumController = require('../controllers/AlbumController');

router.get('', AlbumController.index);
router.post('', AlbumController.store);

module.exports = router;