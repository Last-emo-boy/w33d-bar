const { db } = require('../config/database');

/**
 * Product Model - 商品模型
 */
class Product {
  /**
   * 获取所有商品
   */
  static getAll(filters = {}) {
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    // 分类筛选
    if (filters.category) {
      query += ' AND category = ?';
      params.push(filters.category);
    }

    // 可用性筛选
    if (filters.available !== undefined) {
      query += ' AND is_available = ?';
      params.push(filters.available ? 1 : 0);
    }

    // 搜索
    if (filters.search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    // 排序
    const orderBy = filters.orderBy || 'created_at';
    const order = filters.order === 'asc' ? 'ASC' : 'DESC';
    query += ` ORDER BY ${orderBy} ${order}`;

    // 分页
    if (filters.limit) {
      query += ' LIMIT ? OFFSET ?';
      params.push(filters.limit, filters.offset || 0);
    }

    return db.prepare(query).all(...params);
  }

  /**
   * 获取商品总数
   */
  static getCount(filters = {}) {
    let query = 'SELECT COUNT(*) as count FROM products WHERE 1=1';
    const params = [];

    if (filters.category) {
      query += ' AND category = ?';
      params.push(filters.category);
    }

    if (filters.available !== undefined) {
      query += ' AND is_available = ?';
      params.push(filters.available ? 1 : 0);
    }

    if (filters.search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    const result = db.prepare(query).get(...params);
    return result.count;
  }

  /**
   * 根据 ID 获取商品
   */
  static getById(id) {
    return db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  }

  /**
   * 创建商品
   */
  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO products (name, category, price, description, image_url, stock, is_available)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const info = stmt.run(
      data.name,
      data.category,
      data.price,
      data.description || null,
      data.image_url || null,
      data.stock || 0,
      data.is_available !== undefined ? data.is_available : 1
    );

    return this.getById(info.lastInsertRowid);
  }

  /**
   * 更新商品
   */
  static update(id, data) {
    const fields = [];
    const params = [];

    // 动态构建更新字段
    if (data.name !== undefined) {
      fields.push('name = ?');
      params.push(data.name);
    }
    if (data.category !== undefined) {
      fields.push('category = ?');
      params.push(data.category);
    }
    if (data.price !== undefined) {
      fields.push('price = ?');
      params.push(data.price);
    }
    if (data.description !== undefined) {
      fields.push('description = ?');
      params.push(data.description);
    }
    if (data.image_url !== undefined) {
      fields.push('image_url = ?');
      params.push(data.image_url);
    }
    if (data.stock !== undefined) {
      fields.push('stock = ?');
      params.push(data.stock);
    }
    if (data.is_available !== undefined) {
      fields.push('is_available = ?');
      params.push(data.is_available ? 1 : 0);
    }

    if (fields.length === 0) {
      return this.getById(id);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    const query = `UPDATE products SET ${fields.join(', ')} WHERE id = ?`;
    db.prepare(query).run(...params);

    return this.getById(id);
  }

  /**
   * 删除商品
   */
  static delete(id) {
    const stmt = db.prepare('DELETE FROM products WHERE id = ?');
    const info = stmt.run(id);
    return info.changes > 0;
  }

  /**
   * 获取商品分类列表
   */
  static getCategories() {
    return db.prepare('SELECT DISTINCT category FROM products ORDER BY category').all();
  }

  /**
   * 更新库存
   */
  static updateStock(id, quantity) {
    const stmt = db.prepare('UPDATE products SET stock = stock + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    const info = stmt.run(quantity, id);
    return info.changes > 0;
  }
}

module.exports = Product;
