const db = require('../config/database');
const { successResponse, errorResponse, getPagination } = require('../utils/helpers');

exports.getChords = (req, res) => {
  try {
    const { chordType, difficulty, page = 1, limit = 20 } = req.query;
    const { offset } = getPagination(page, limit);

    let query = 'SELECT * FROM chords WHERE 1=1';
    const params = [];

    if (chordType) {
      query += ' AND chord_type = ?';
      params.push(chordType);
    }

    if (difficulty) {
      query += ' AND difficulty = ?';
      params.push(difficulty);
    }

    query += ' ORDER BY name ASC LIMIT ?, ?';
    params.push(offset, parseInt(limit));

    db.query(query, params, (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      return successResponse(res, 200, results);
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.getChord = (req, res) => {
  try {
    const { id } = req.params;

    db.query('SELECT * FROM chords WHERE id = ?', [id], (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.length === 0) {
        return errorResponse(res, 404, 'Chord not found');
      }

      return successResponse(res, 200, results[0]);
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.searchChord = (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return errorResponse(res, 400, 'Search query is required');
    }

    db.query(
      'SELECT * FROM chords WHERE name LIKE ? ORDER BY name ASC',
      [`%${q}%`],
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

exports.createChord = (req, res) => {
  try {
    const { name, chordType, fingerPlacement, difficulty, description } = req.body;
    const audioUrl = req.files?.audio ? `/uploads/${req.files.audio[0].filename}` : null;
    const diagramUrl = req.files?.diagram ? `/uploads/${req.files.diagram[0].filename}` : null;

    if (!name || !chordType) {
      return errorResponse(res, 400, 'Name and chord type are required');
    }

    db.query(
      'INSERT INTO chords SET ?',
      {
        name,
        chord_type: chordType,
        diagram_url: diagramUrl,
        audio_url: audioUrl,
        finger_placement: fingerPlacement ? JSON.stringify(fingerPlacement) : null,
        difficulty,
        description
      },
      (error, results) => {
        if (error) {
          if (error.code === 'ER_DUP_ENTRY') {
            return errorResponse(res, 400, 'Chord already exists');
          }
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 201, { id: results.insertId }, 'Chord created successfully');
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};
