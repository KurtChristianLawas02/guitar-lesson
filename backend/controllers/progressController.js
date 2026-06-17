const db = require('../config/database');
const { successResponse, errorResponse, calculateProgress } = require('../utils/helpers');

exports.getProgress = (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    // Get user's progress
    db.query(
      `SELECT p.*, l.title, l.level, l.module 
       FROM progress p 
       JOIN lessons l ON p.lesson_id = l.id 
       WHERE p.user_id = ? 
       ORDER BY p.last_accessed DESC 
       LIMIT ?, ?`,
      [req.user.id, offset, parseInt(limit)],
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        // Get total lessons count
        db.query('SELECT COUNT(*) as total FROM lessons', (error, totalResults) => {
          if (error) {
            return errorResponse(res, 500, 'Database error', error);
          }

          const totalLessons = totalResults[0].total;
          const completedLessons = results.filter(p => p.completed).length;
          const overallProgress = calculateProgress(completedLessons, totalLessons);

          return successResponse(res, 200, {
            progress: results,
            summary: {
              totalLessons,
              completedLessons,
              overallProgress,
              averageScore: Math.round(results.reduce((sum, p) => sum + (p.quiz_score || 0), 0) / results.length) || 0
            }
          });
        });
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.updateProgress = (req, res) => {
  try {
    const { lessonId, practiceTime } = req.body;

    if (!lessonId) {
      return errorResponse(res, 400, 'Lesson ID is required');
    }

    db.query(
      `INSERT INTO progress (user_id, lesson_id, practice_time) 
       VALUES (?, ?, ?) 
       ON DUPLICATE KEY UPDATE practice_time = practice_time + ?`,
      [req.user.id, lessonId, practiceTime || 0, practiceTime || 0],
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 200, {}, 'Progress updated successfully');
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.completeLesson = (req, res) => {
  try {
    const { lessonId } = req.params;

    db.query(
      `INSERT INTO progress (user_id, lesson_id, completed) 
       VALUES (?, ?, 1) 
       ON DUPLICATE KEY UPDATE completed = 1`,
      [req.user.id, lessonId],
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        // Check if module is complete to award certificate
        db.query(
          `SELECT COUNT(*) as total, SUM(completed) as completed 
           FROM progress p 
           JOIN lessons l ON p.lesson_id = l.id 
           WHERE p.user_id = ? AND l.module = (SELECT module FROM lessons WHERE id = ?)`,
          [req.user.id, lessonId],
          (error, moduleResults) => {
            if (error) {
              return errorResponse(res, 500, 'Database error', error);
            }

            if (moduleResults[0].total === moduleResults[0].completed) {
              // Award certificate
              db.query(
                'SELECT DISTINCT module FROM lessons WHERE id = ?',
                [lessonId],
                (error, moduleData) => {
                  if (error) {
                    return errorResponse(res, 500, 'Database error', error);
                  }

                  const module = moduleData[0].module;
                  db.query(
                    'INSERT INTO certificates (user_id, module) VALUES (?, ?)',
                    [req.user.id, module],
                    (error) => {
                      if (error) {
                        console.log('Certificate error:', error);
                      }
                    }
                  );
                }
              );
            }

            return successResponse(res, 200, {}, 'Lesson completed successfully');
          }
        );
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.getModuleProgress = (req, res) => {
  try {
    const { module } = req.params;

    db.query(
      `SELECT COUNT(*) as total, SUM(completed) as completed 
       FROM progress p 
       JOIN lessons l ON p.lesson_id = l.id 
       WHERE p.user_id = ? AND l.module = ?`,
      [req.user.id, module],
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        const progress = calculateProgress(results[0].completed || 0, results[0].total);

        return successResponse(res, 200, {
          module,
          total: results[0].total,
          completed: results[0].completed || 0,
          progress
        });
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};
