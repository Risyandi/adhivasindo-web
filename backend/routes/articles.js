const express = require('express');
const router = express.Router();
const ArticleController = require('../controllers/articleController');
const authMiddleware = require('../middleware/auth');
const { validateArticle } = require('../middleware/validation');

// GET /api/articles - Get all articles with search and pagination
router.get('/', ArticleController.getArticles);

// GET /api/articles/user - Get user's articles
router.get('/user', authMiddleware, ArticleController.getUserArticles);

// POST /api/articles - Create new article
router.post('/', authMiddleware, validateArticle, ArticleController.createArticle);

// GET /api/articles/:id - Get single article
router.get('/:id', ArticleController.getArticle);

// PUT /api/articles/:id - Update article
router.put('/:id', authMiddleware, validateArticle, ArticleController.updateArticle);

// DELETE /api/articles/:id - Delete article
router.delete('/:id', authMiddleware, ArticleController.deleteArticle);

module.exports = router;