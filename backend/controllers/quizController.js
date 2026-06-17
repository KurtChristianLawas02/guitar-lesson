const db = require('../config/database');
const { successResponse, errorResponse } = require('../utils/helpers');

exports.getQuizzes = (req, res) => {
  try {
    const { lessonId } = req.params;

    db.query('SELECT * FROM quizzes WHERE lesson_id = ? ORDER BY id ASC', [lessonId], (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      return successResponse(res, 200, results);
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.submitQuiz = (req, res) => {
  try {
    const { lessonId, answers } = req.body;

    if (!lessonId || !answers || Object.keys(answers).length === 0) {
      return errorResponse(res, 400, 'Lesson ID and answers are required');
    }

    // Get all quiz questions
    db.query('SELECT * FROM quizzes WHERE lesson_id = ?', [lessonId], (error, quizzes) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      let correctCount = 0;
      const results = [];

      // Calculate score
      quizzes.forEach(quiz => {
        const isCorrect = answers[quiz.id] === quiz.correct_answer;
        if (isCorrect) correctCount++;

        results.push({
          questionId: quiz.id,
          question: quiz.question,
          userAnswer: answers[quiz.id],
          correctAnswer: quiz.correct_answer,
          isCorrect: isCorrect,
          explanation: quiz.explanation
        });
      });

      const score = Math.round((correctCount / quizzes.length) * 100);

      // Update or insert progress
      db.query(
        'INSERT INTO progress (user_id, lesson_id, completed, quiz_score) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE completed = 1, quiz_score = ?',
        [req.user.id, lessonId, true, score, score],
        (error) => {
          if (error) {
            return errorResponse(res, 500, 'Database error', error);
          }

          return successResponse(res, 200, {
            score: score,
            correctCount: correctCount,
            totalQuestions: quizzes.length,
            results: results
          });
        }
      );
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.createQuiz = (req, res) => {
  try {
    const { lessonId, question, questionType, optionA, optionB, optionC, optionD, correctAnswer, explanation } = req.body;
    const audioUrl = req.file ? `/uploads/${req.file.filename}` : null;

    if (!lessonId || !question || !questionType || !optionA || !optionB || !correctAnswer) {
      return errorResponse(res, 400, 'All required fields must be provided');
    }

    db.query(
      'INSERT INTO quizzes SET ?',
      {
        lesson_id: lessonId,
        question,
        question_type: questionType,
        option_a: optionA,
        option_b: optionB,
        option_c: optionC,
        option_d: optionD,
        correct_answer: correctAnswer,
        explanation,
        audio_url: audioUrl
      },
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 201, { id: results.insertId }, 'Quiz created successfully');
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};
