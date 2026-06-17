const express = require('express');
const lessonController = require('../controllers/lessonController');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Public routes
router.get('/', lessonController.getLessons);
router.get('/:id', lessonController.getLesson);

// Protected routes - Instructor/Admin only
router.post('/', authenticate, authorize(['instructor', 'admin']), upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'pdf', maxCount: 1 }
]), lessonController.createLesson);

router.put('/:id', authenticate, authorize(['instructor', 'admin']), upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'pdf', maxCount: 1 }
]), lessonController.updateLesson);

router.delete('/:id', authenticate, authorize(['instructor', 'admin']), lessonController.deleteLesson);

module.exports = router;
