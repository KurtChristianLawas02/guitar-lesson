const db = require('../config/database');
const { successResponse, errorResponse, getPagination } = require('../utils/helpers');

exports.getLessons = (req, res) => {
  try {
    const { level, module, page = 1, limit = 10 } = req.query;
    const { offset } = getPagination(page, limit);

    let query = 'SELECT * FROM lessons WHERE 1=1';
    const params = [];

    if (level) {
      query += ' AND level = ?';
      params.push(level);
    }

    if (module) {
      query += ' AND module = ?';
      params.push(module);
    }

    query += ' ORDER BY created_at DESC LIMIT ?, ?';
    params.push(offset, parseInt(limit));

    db.query(query, params, (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      // Get total count
      let countQuery = 'SELECT COUNT(*) as total FROM lessons WHERE 1=1';
      const countParams = [];
      if (level) {
        countQuery += ' AND level = ?';
        countParams.push(level);
      }
      if (module) {
        countQuery += ' AND module = ?';
        countParams.push(module);
      }

      db.query(countQuery, countParams, (error, countResults) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 200, {
          lessons: results,
          pagination: {
            total: countResults[0].total,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(countResults[0].total / limit)
          }
        });
      });
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.getLesson = (req, res) => {
  try {
    const { id } = req.params;

    db.query('SELECT * FROM lessons WHERE id = ?', [id], (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.length === 0) {
        return errorResponse(res, 404, 'Lesson not found');
      }

      return successResponse(res, 200, results[0]);
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.createLesson = (req, res) => {
  try {
    const { title, description, level, module, duration, content } = req.body;
    const videoUrl = req.files?.video ? `/uploads/${req.files.video[0].filename}` : null;
    const pdfUrl = req.files?.pdf ? `/uploads/${req.files.pdf[0].filename}` : null;

    // Validation
    if (!title || !description || !level || !module || !content) {
      return errorResponse(res, 400, 'All required fields must be provided');
    }

    db.query(
      'INSERT INTO lessons SET ?',
      {
        title,
        description,
        level,
        module,
        duration,
        content,
        video_url: videoUrl,
        pdf_url: pdfUrl,
        instructor_id: req.user.id
      },
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 201, { id: results.insertId }, 'Lesson created successfully');
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.updateLesson = (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, level, module, duration, content } = req.body;
    const videoUrl = req.files?.video ? `/uploads/${req.files.video[0].filename}` : null;
    const pdfUrl = req.files?.pdf ? `/uploads/${req.files.pdf[0].filename}` : null;

    let updateQuery = 'UPDATE lessons SET title = ?, description = ?, level = ?, module = ?, duration = ?, content = ?';
    const params = [title, description, level, module, duration, content];

    if (videoUrl) {
      updateQuery += ', video_url = ?';
      params.push(videoUrl);
    }

    if (pdfUrl) {
      updateQuery += ', pdf_url = ?';
      params.push(pdfUrl);
    }

    updateQuery += ' WHERE id = ? AND instructor_id = ?';
    params.push(id, req.user.id);

    db.query(updateQuery, params, (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.affectedRows === 0) {
        return errorResponse(res, 404, 'Lesson not found or you do not have permission to update it');
      }

      return successResponse(res, 200, { id }, 'Lesson updated successfully');
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.deleteLesson = (req, res) => {
  try {
    const { id } = req.params;

    db.query('DELETE FROM lessons WHERE id = ? AND instructor_id = ?', [id, req.user.id], (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.affectedRows === 0) {
        return errorResponse(res, 404, 'Lesson not found or you do not have permission to delete it');
      }

      return successResponse(res, 200, {}, 'Lesson deleted successfully');
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};
