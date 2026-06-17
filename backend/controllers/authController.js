const db = require('../config/database');
const { hashPassword, comparePassword, generateToken, isValidEmail, isValidPassword } = require('../utils/auth');
const { successResponse, errorResponse } = require('../utils/helpers');

exports.register = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm } = req.body;

    // Validation
    if (!name || !email || !password || !passwordConfirm) {
      return errorResponse(res, 400, 'All fields are required');
    }

    if (!isValidEmail(email)) {
      return errorResponse(res, 400, 'Please provide a valid email');
    }

    if (!isValidPassword(password)) {
      return errorResponse(res, 400, 'Password must be at least 8 characters long');
    }

    if (password !== passwordConfirm) {
      return errorResponse(res, 400, 'Passwords do not match');
    }

    // Check if email already exists
    db.query('SELECT email FROM users WHERE email = ?', [email], async (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.length > 0) {
        return errorResponse(res, 400, 'Email already in use');
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Insert user
      db.query(
        'INSERT INTO users SET ?',
        { name: name, email: email, password: hashedPassword, role: 'student' },
        (error, results) => {
          if (error) {
            return errorResponse(res, 500, 'Database error', error);
          }

          return successResponse(res, 201, { id: results.insertId }, 'User registered successfully');
        }
      );
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return errorResponse(res, 400, 'Email and password are required');
    }

    // Find user
    db.query('SELECT * FROM users WHERE email = ?', [email], async (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.length === 0) {
        return errorResponse(res, 401, 'Email or password is incorrect');
      }

      const user = results[0];

      // Compare password
      const passwordMatch = await comparePassword(password, user.password);

      if (!passwordMatch) {
        return errorResponse(res, 401, 'Email or password is incorrect');
      }

      // Generate token
      const token = generateToken(user);

      // Return user data with token
      const userWithoutPassword = { ...user };
      delete userWithoutPassword.password;

      return successResponse(res, 200, { user: userWithoutPassword, token }, 'Login successful');
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.getProfile = (req, res) => {
  try {
    db.query('SELECT id, name, email, role, profile_image, bio, phone, created_at FROM users WHERE id = ?', [req.user.id], (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      if (results.length === 0) {
        return errorResponse(res, 404, 'User not found');
      }

      return successResponse(res, 200, results[0], 'Profile retrieved successfully');
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};

exports.updateProfile = (req, res) => {
  try {
    const { name, bio, phone } = req.body;
    const profileImage = req.file ? `/uploads/${req.file.filename}` : null;

    let updateQuery = 'UPDATE users SET name = ?, bio = ?, phone = ?';
    const params = [name, bio, phone];

    if (profileImage) {
      updateQuery += ', profile_image = ?';
      params.push(profileImage);
    }

    updateQuery += ' WHERE id = ?';
    params.push(req.user.id);

    db.query(updateQuery, params, (error, results) => {
      if (error) {
        return errorResponse(res, 500, 'Database error', error);
      }

      return successResponse(res, 200, { id: req.user.id }, 'Profile updated successfully');
    });
  } catch (error) {
    errorResponse(res, 500, 'Server error', error.message);
  }
};
