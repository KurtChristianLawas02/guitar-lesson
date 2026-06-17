const db = require('../config/database');
const { successResponse, errorResponse } = require('../utils/helpers');

exports.addFavorite = (req, res) => {
  try {
    const { lessonId } = req.body;

    if (!lessonId) {
      return errorResponse(res, 400, 'Lesson ID is required');
    }

    db.query(
      'INSERT INTO favorites (user_id, lesson_id) VALUES (?, ?)',
      [req.user.id, lessonId],
      (error, results) => {
        if (error) {
          if (error.code === 'ER_DUP_ENTRY') {
            return errorResponse(res, 400, 'This lesson is already in your favorites');
          }
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 201, { id: results.insertId }, 'Added to favorites');
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.removeFavorite = (req, res) => {
  try {
    const { id } = req.params;

    db.query(
      'DELETE FROM favorites WHERE id = ? AND user_id = ?',
      [id, req.user.id],
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        if (results.affectedRows === 0) {
          return errorResponse(res, 404, 'Favorite not found');
        }

        return successResponse(res, 200, {}, 'Removed from favorites');
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.getFavorites = (req, res) => {
  try {
    db.query(
      `SELECT f.id, l.* 
       FROM favorites f 
       JOIN lessons l ON f.lesson_id = l.id 
       WHERE f.user_id = ? 
       ORDER BY f.created_at DESC`,
      [req.user.id],
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 200, results);
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};
