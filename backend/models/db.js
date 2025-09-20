const pool = require('../config/database');

class Database {
  constructor() {
    this.pool = pool;
  }

  // User operations
  async createUser(email, password, name) {
    const query = `
      INSERT INTO users (email, password, name, created_at, updated_at) 
      VALUES (?, ?, ?, NOW(), NOW())
    `;
    const [result] = await this.pool.execute(query, [email, password, name]);
    return result.insertId;
  }

  async findUserByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ? LIMIT 1';
    const [rows] = await this.pool.execute(query, [email]);
    return rows[0] || null;
  }

  async findUserById(id) {
    const query = 'SELECT id, email, name, created_at FROM users WHERE id = ? LIMIT 1';
    const [rows] = await this.pool.execute(query, [id]);
    return rows[0] || null;
  }

  // Article operations
  async createArticle(title, content, userId) {
    const query = `
      INSERT INTO articles (title, content, user_id, created_at, updated_at) 
      VALUES (?, ?, ?, NOW(), NOW())
    `;
    const [result] = await this.pool.execute(query, [title, content, userId]);
    return result.insertId;
  }

  async getArticleById(id) {
    const query = `
      SELECT a.*, u.name as author_name 
      FROM articles a 
      JOIN users u ON a.user_id = u.id 
      WHERE a.id = ? 
      LIMIT 1
    `;
    const [rows] = await this.pool.execute(query, [id]);
    return rows[0] || null;
  }

  async updateArticle(id, title, content, userId) {
    const query = `
      UPDATE articles 
      SET title = ?, content = ?, updated_at = NOW() 
      WHERE id = ? AND user_id = ?
    `;
    const [result] = await this.pool.execute(query, [title, content, id, userId]);
    return result.affectedRows > 0;
  }

  async deleteArticle(id, userId) {
    const query = 'DELETE FROM articles WHERE id = ? AND user_id = ?';
    const [result] = await this.pool.execute(query, [id, userId]);
    return result.affectedRows > 0;
  }

  async getArticles(search, page = 1, limit = 10, userId = null) {
    const offset = (page - 1) * limit;
    let query = `
      SELECT a.*, u.name as author_name,
             (SELECT COUNT(*) FROM articles) as total_count
      FROM articles a 
      JOIN users u ON a.user_id = u.id
    `;
    const params = [];
    
    // Add search condition
    if (search) {
      query += ' WHERE a.title LIKE ? OR a.content LIKE ?';
      params.push(`%${search}%`, `%${search}%`);
    }

    // Add user filter if specified
    if (userId) {
      if (search) {
        query += ' AND';
      } else {
        query += ' WHERE';
      }
      query += ' a.user_id = ?';
      params.push(userId);
    }

    query += ' ORDER BY a.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [rows] = await this.pool.execute(query, params);
    
    // Get total count for pagination
    const totalQuery = 'SELECT COUNT(*) as total FROM articles';
    const [totalRows] = await this.pool.execute(totalQuery);
    const totalCount = totalRows[0].total;

    return {
      articles: rows,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
        hasNextPage: parseInt(page) < Math.ceil(totalCount / limit),
        hasPrevPage: parseInt(page) > 1
      }
    };
  }

  async getUserArticles(userId, page = 1, limit = 10) {
    return this.getArticles(null, page, limit, userId);
  }
}

module.exports = new Database();