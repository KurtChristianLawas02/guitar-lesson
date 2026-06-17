const express = require('express');
const favoriteController = require('../controllers/favoriteController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.get('/', authenticate, favoriteController.getFavorites);
router.post('/', authenticate, favoriteController.addFavorite);
router.delete('/:id', authenticate, favoriteController.removeFavorite);

module.exports = router;
