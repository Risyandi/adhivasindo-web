const jwt = require('jsonwebtoken');
const Helpers = require('../utils/helpers');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return Helpers.errorResponse(res, 'No token provided', 401);
    }

    const decoded = Helpers.verifyToken(token);
    if (!decoded) {
      return Helpers.errorResponse(res, 'Invalid token', 401);
    }

    req.user = decoded;
    next();
  } catch (error) {
    Helpers.errorResponse(res, 'Authentication error', 500);
  }
};

module.exports = authMiddleware;