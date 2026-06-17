const express = require('express');
const quizController = require('../controllers/quizController');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Get quizzes for a lesson
router.get('/:lessonId', quizController.getQuizzes);

// Submit quiz
router.post('/submit/answer', authenticate, quizController.submitQuiz);

// Create quiz - Admin/Instructor only
router.post('/', authenticate, authorize(['instructor', 'admin']), upload.single('audio'), quizController.createQuiz);

module.exports = router;
