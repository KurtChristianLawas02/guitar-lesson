const express = require('express');
const chordController = require('../controllers/chordController');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Public routes
router.get('/', chordController.getChords);
router.get('/:id', chordController.getChord);
router.get('/search/query', chordController.searchChord);

// Protected routes - Admin/Instructor only
router.post('/', authenticate, authorize(['instructor', 'admin']), upload.fields([
  { name: 'audio', maxCount: 1 },
  { name: 'diagram', maxCount: 1 }
]), chordController.createChord);

module.exports = router;
