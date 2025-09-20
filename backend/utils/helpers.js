const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class Helpers {
  // Password hashing
  static async hashPassword(password) {
    const salt = await bcrypt.genSalt(12);
    return await bcrypt.hash(password, salt);
  }

  static async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

  // JWT operations
  static generateToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN
    });
  }

  static verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return null;
    }
  }

  // Response helpers
  static successResponse(res, data, message = 'Success', status = 200) {
    return res.status(status).json({
      success: true,
      message,
      data
    });
  }

  static errorResponse(res, message, status = 400, errors = null) {
    return res.status(status).json({
      success: false,
      message,
      errors
    });
  }
}

module.exports = Helpers;