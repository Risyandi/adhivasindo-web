const db = require('../models/db');
const Helpers = require('../utils/helpers');

class ArticleController {
  // Create article
  static async createArticle(req, res) {
    try {
      const { title, content } = req.body;
      const userId = req.user.id;

      // Create article
      const articleId = await db.createArticle(title, content, userId);
      const article = await db.getArticleById(articleId);

      Helpers.successResponse(res, article, 'Article created successfully', 201);
    } catch (error) {
      console.error('Create article error:', error);
      Helpers.errorResponse(res, 'Failed to create article', 500);
    }
  }

  // Get all articles with search and pagination
  static async getArticles(req, res) {
    try {
      const { search, page = 1, limit = 10 } = req.query;
      
      const result = await db.getArticles(
        search || null, 
        parseInt(page), 
        parseInt(limit)
      );

      Helpers.successResponse(res, result, 'Articles retrieved successfully');
    } catch (error) {
      console.error('Get articles error:', error);
      Helpers.errorResponse(res, 'Failed to retrieve articles', 500);
    }
  }

  // Get user's articles
  static async getUserArticles(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const userId = req.user.id;

      const result = await db.getUserArticles(
        userId,
        parseInt(page),
        parseInt(limit)
      );

      Helpers.successResponse(res, result, 'User articles retrieved successfully');
    } catch (error) {
      console.error('Get user articles error:', error);
      Helpers.errorResponse(res, 'Failed to retrieve user articles', 500);
    }
  }

  // Get single article
  static async getArticle(req, res) {
    try {
      const { id } = req.params;
      const article = await db.getArticleById(id);

      if (!article) {
        return Helpers.errorResponse(res, 'Article not found', 404);
      }

      Helpers.successResponse(res, article, 'Article retrieved successfully');
    } catch (error) {
      console.error('Get article error:', error);
      Helpers.errorResponse(res, 'Failed to retrieve article', 500);
    }
  }

  // Update article
  static async updateArticle(req, res) {
    try {
      const { id } = req.params;
      const { title, content } = req.body;
      const userId = req.user.id;

      // Check if article exists and belongs to user
      const existingArticle = await db.getArticleById(id);
      if (!existingArticle) {
        return Helpers.errorResponse(res, 'Article not found', 404);
      }

      if (existingArticle.user_id !== userId) {
        return Helpers.errorResponse(res, 'Unauthorized to update this article', 403);
      }

      // Update article
      const updated = await db.updateArticle(id, title, content, userId);
      if (!updated) {
        return Helpers.errorResponse(res, 'Failed to update article', 500);
      }

      const article = await db.getArticleById(id);
      Helpers.successResponse(res, article, 'Article updated successfully');
    } catch (error) {
      console.error('Update article error:', error);
      Helpers.errorResponse(res, 'Failed to update article', 500);
    }
  }

  // Delete article
  static async deleteArticle(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Check if article exists and belongs to user
      const existingArticle = await db.getArticleById(id);
      if (!existingArticle) {
        return Helpers.errorResponse(res, 'Article not found', 404);
      }

      if (existingArticle.user_id !== userId) {
        return Helpers.errorResponse(res, 'Unauthorized to delete this article', 403);
      }

      // Delete article
      const deleted = await db.deleteArticle(id, userId);
      if (!deleted) {
        return Helpers.errorResponse(res, 'Failed to delete article', 500);
      }

      Helpers.successResponse(res, null, 'Article deleted successfully', 200);
    } catch (error) {
      console.error('Delete article error:', error);
      Helpers.errorResponse(res, 'Failed to delete article', 500);
    }
  }
}

module.exports = ArticleController;