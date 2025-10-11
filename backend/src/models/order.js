const { db } = require('../config/database');

/**
 * Order Model - 订单模型
 */
class Order {
  /**
   * 生成订单号
   */
  static generateOrderNumber() {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const timeStr = now.getTime().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `ORD${dateStr}${timeStr}${random}`;
  }

  /**
   * 获取所有订单
   */
  static getAll(filters = {}) {
    let query = 'SELECT * FROM orders WHERE 1=1';
    const params = [];

    // 状态筛选
    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    // 房间号筛选
    if (filters.room_number) {
      query += ' AND room_number = ?';
      params.push(filters.room_number);
    }

    // 日期范围筛选
    if (filters.start_date) {
      query += ' AND created_at >= ?';
      params.push(filters.start_date);
    }
    if (filters.end_date) {
      query += ' AND created_at <= ?';
      params.push(filters.end_date);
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
   * 获取订单总数
   */
  static getCount(filters = {}) {
    let query = 'SELECT COUNT(*) as count FROM orders WHERE 1=1';
    const params = [];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.room_number) {
      query += ' AND room_number = ?';
      params.push(filters.room_number);
    }

    const result = db.prepare(query).get(...params);
    return result.count;
  }

  /**
   * 根据 ID 获取订单（包含订单项）
   */
  static getById(id) {
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
    
    if (!order) {
      return null;
    }

    // 获取订单项
    order.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(id);
    
    return order;
  }

  /**
   * 根据订单号获取订单
   */
  static getByOrderNumber(orderNumber) {
    const order = db.prepare('SELECT * FROM orders WHERE order_number = ?').get(orderNumber);
    
    if (!order) {
      return null;
    }

    order.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
    
    return order;
  }

  /**
   * 创建订单
   */
  static create(data) {
    // 开始事务
    const transaction = db.transaction((orderData) => {
      // 1. 创建订单
      const orderNumber = this.generateOrderNumber();
      const orderStmt = db.prepare(`
        INSERT INTO orders (order_number, customer_name, room_number, total_amount, status, notes)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      const orderInfo = orderStmt.run(
        orderNumber,
        orderData.customer_name || null,
        orderData.room_number,
        orderData.total_amount,
        'pending',
        orderData.notes || null
      );

      const orderId = orderInfo.lastInsertRowid;

      // 2. 创建订单项
      const itemStmt = db.prepare(`
        INSERT INTO order_items (order_id, product_id, product_name, quantity, price, subtotal)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

      for (const item of orderData.items) {
        itemStmt.run(
          orderId,
          item.product_id,
          item.product_name,
          item.quantity,
          item.price,
          item.subtotal
        );

        // 3. 更新库存（如果商品有库存管理）
        const product = db.prepare('SELECT stock FROM products WHERE id = ?').get(item.product_id);
        if (product && product.stock > 0) {
          db.prepare('UPDATE products SET stock = stock - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
            .run(item.quantity, item.product_id);
        }
      }

      return orderId;
    });

    const orderId = transaction(data);
    return this.getById(orderId);
  }

  /**
   * 更新订单状态
   */
  static updateStatus(id, status) {
    const stmt = db.prepare(`
      UPDATE orders 
      SET status = ?, updated_at = CURRENT_TIMESTAMP 
      WHERE id = ?
    `);
    
    const info = stmt.run(status, id);
    
    if (info.changes === 0) {
      return null;
    }
    
    return this.getById(id);
  }

  /**
   * 更新订单
   */
  static update(id, data) {
    const fields = [];
    const params = [];

    if (data.customer_name !== undefined) {
      fields.push('customer_name = ?');
      params.push(data.customer_name);
    }
    if (data.room_number !== undefined) {
      fields.push('room_number = ?');
      params.push(data.room_number);
    }
    if (data.notes !== undefined) {
      fields.push('notes = ?');
      params.push(data.notes);
    }
    if (data.status !== undefined) {
      fields.push('status = ?');
      params.push(data.status);
    }

    if (fields.length === 0) {
      return this.getById(id);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    const query = `UPDATE orders SET ${fields.join(', ')} WHERE id = ?`;
    db.prepare(query).run(...params);

    return this.getById(id);
  }

  /**
   * 取消订单
   */
  static cancel(id) {
    return this.updateStatus(id, 'cancelled');
  }

  /**
   * 获取订单统计
   */
  static getStatistics(filters = {}) {
    let query = `
      SELECT 
        COUNT(*) as total_orders,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_orders,
        SUM(CASE WHEN status = 'preparing' THEN 1 ELSE 0 END) as preparing_orders,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_orders,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_orders,
        SUM(total_amount) as total_revenue,
        AVG(total_amount) as average_order_value
      FROM orders
      WHERE 1=1
    `;
    const params = [];

    if (filters.start_date) {
      query += ' AND created_at >= ?';
      params.push(filters.start_date);
    }
    if (filters.end_date) {
      query += ' AND created_at <= ?';
      params.push(filters.end_date);
    }

    return db.prepare(query).get(...params);
  }
}

module.exports = Order;
