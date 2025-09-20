const db = require('../models/db');
const Helpers = require('../utils/helpers');

class AuthController {
  // Register user
  static async register(req, res) {
    try {
      const { email, password, name } = req.body;

      // Check if user already exists
      const existingUser = await db.findUserByEmail(email);
      if (existingUser) {
        return Helpers.errorResponse(res, 'User already exists with this email', 409);
      }

      // Hash password
      const hashedPassword = await Helpers.hashPassword(password);

      // Create user
      const userId = await db.createUser(email, hashedPassword, name);
      const user = await db.findUserById(userId);

      // Generate token
      const token = Helpers.generateToken({
        id: user.id,
        email: user.email,
        name: user.name
      });

      // Remove password from response
      const { password: _, ...userResponse } = user;

      Helpers.successResponse(res, {
        user: userResponse,
        token
      }, 'User registered successfully', 201);
    } catch (error) {
      console.error('Register error:', error);
      Helpers.errorResponse(res, 'Registration failed', 500);
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await db.findUserByEmail(email);
      if (!user) {
        return Helpers.errorResponse(res, 'Invalid credentials', 401);
      }

      // Check password
      const isPasswordValid = await Helpers.comparePassword(password, user.password);
      if (!isPasswordValid) {
        return Helpers.errorResponse(res, 'Invalid credentials', 401);
      }

      // Generate token
      const token = Helpers.generateToken({
        id: user.id,
        email: user.email,
        name: user.name
      });

      // Remove password from response
      const { password: _, ...userResponse } = user;

      Helpers.successResponse(res, {
        user: userResponse,
        token
      }, 'Login successful');
    } catch (error) {
      console.error('Login error:', error);
      Helpers.errorResponse(res, 'Login failed', 500);
    }
  }

  // Get current user
  static async getMe(req, res) {
    try {
      const user = await db.findUserById(req.user.id);
      if (!user) {
        return Helpers.errorResponse(res, 'User not found', 404);
      }

      // Remove password from response
      const { password: _, ...userResponse } = user;

      Helpers.successResponse(res, userResponse, 'User profile retrieved successfully');
    } catch (error) {
      console.error('Get me error:', error);
      Helpers.errorResponse(res, 'Failed to get user profile', 500);
    }
  }
}

module.exports = AuthController;