const express = require('express');
const progressController = require('../controllers/progressController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.get('/', authenticate, progressController.getProgress);
router.post('/update', authenticate, progressController.updateProgress);
router.post('/complete/:lessonId', authenticate, progressController.completeLesson);
router.get('/module/:module', authenticate, progressController.getModuleProgress);

module.exports = router;
