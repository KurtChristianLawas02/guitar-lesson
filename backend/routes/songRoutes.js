const express = require('express');
const songController = require('../controllers/songController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', songController.getSongs);
router.get('/:id', songController.getSong);

// Protected routes - Admin/Instructor only
router.post('/', authenticate, authorize(['instructor', 'admin']), songController.createSong);

module.exports = router;
