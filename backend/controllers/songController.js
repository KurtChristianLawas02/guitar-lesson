const db = require('../config/database');
const { successResponse, errorResponse, getPagination } = require('../utils/helpers');

exports.getSongs = (req, res) => {
  try {
    const { difficulty, page = 1, limit = 10 } = req.query;
    const { offset } = getPagination(page, limit);

    let query = 'SELECT id, title, artist, difficulty FROM songs WHERE 1=1';
    const params = [];

    if (difficulty) {
      query += ' AND difficulty = ?';
      params.push(difficulty);
    }

    query += ' ORDER BY created_at DESC LIMIT ?, ?';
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

exports.getSong = (req, res) => {
  try {
    const { id } = req.params;

    db.query('SELECT * FROM songs WHERE id = ?', [id], (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.length === 0) {
        return errorResponse(res, 404, 'Song not found');
      }

      return successResponse(res, 200, results[0]);
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.createSong = (req, res) => {
  try {
    const { title, artist, difficulty, lyricsWithChords, tempo } = req.body;

    if (!title || !artist || !lyricsWithChords) {
      return errorResponse(res, 400, 'Title, artist, and lyrics are required');
    }

    db.query(
      'INSERT INTO songs SET ?',
      {
        title,
        artist,
        difficulty,
        lyrics_with_chords: lyricsWithChords,
        tempo
      },
      (error, results) => {
        if (error) {
          return errorResponse(res, 500, 'Database error', error);
        }

        return successResponse(res, 201, { id: results.insertId }, 'Song created successfully');
      }
    );
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};
