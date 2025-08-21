const express = require('express');
const ArtistController = require('../controllers/ArtistController')
const router = express.Router();

router.get('', ArtistController.index);
router.post('', ArtistController.store);
router.get('/:id', ArtistController.show);
router.post('/:id/upload', ArtistController.upload);
router.delete('/:id', ArtistController.delete);
router.patch('/:id', ArtistController.update);

module.exports = router;