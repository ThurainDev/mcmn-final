const express = require('express');
const SongController = require('../controllers/SongController');
const router = express.Router();

router.get('', SongController.index);
router.post('', SongController.store);
router.get('/:id', SongController.show);
router.patch('/:id', SongController.update);
router.delete('/:id', SongController.delete);

module.exports = router;
