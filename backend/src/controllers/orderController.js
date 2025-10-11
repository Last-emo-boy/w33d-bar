const Order = require('../models/order');
const Product = require('../models/product');
const { AppError } = require('../middleware/errorHandler');

/**
 * Order Controller - 订单控制器
 */

/**
 * @route   GET /api/orders
 * @desc    获取订单列表
 * @access  Admin
 */
exports.getOrders = (req, res) => {
  const {
    status,
    room_number,
    start_date,
    end_date,
    page = 1,
    limit = 20,
    orderBy = 'created_at',
    order = 'desc'
  } = req.query;

  const filters = {
    status,
    room_number,
    start_date,
    end_date,
    orderBy,
    order,
    limit: Math.min(parseInt(limit), 100),
    offset: (parseInt(page) - 1) * parseInt(limit)
  };

  const orders = Order.getAll(filters);
  const total = Order.getCount(filters);

  res.json({
    success: true,
    data: {
      orders,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};

/**
 * @route   GET /api/orders/:id
 * @desc    获取单个订单
 * @access  Public
 */
exports.getOrder = (req, res) => {
  const order = Order.getById(req.params.id);

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  res.json({
    success: true,
    data: order
  });
};

/**
 * @route   GET /api/orders/number/:orderNumber
 * @desc    根据订单号获取订单
 * @access  Public
 */
exports.getOrderByNumber = (req, res) => {
  const order = Order.getByOrderNumber(req.params.orderNumber);

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  res.json({
    success: true,
    data: order
  });
};

/**
 * @route   POST /api/orders
 * @desc    创建订单
 * @access  Public
 */
exports.createOrder = (req, res) => {
  const { items, customer_name, room_number, notes } = req.body;

  // 验证并获取商品信息
  let totalAmount = 0;
  const orderItems = [];

  for (const item of items) {
    const product = Product.getById(item.product_id);

    if (!product) {
      throw new AppError(`Product with id ${item.product_id} not found`, 404);
    }

    if (!product.is_available) {
      throw new AppError(`Product "${product.name}" is not available`, 400);
    }

    // 检查库存（如果商品管理库存）
    if (product.stock > 0 && product.stock < item.quantity) {
      throw new AppError(
        `Insufficient stock for product "${product.name}". Available: ${product.stock}`,
        400
      );
    }

    const subtotal = product.price * item.quantity;
    totalAmount += subtotal;

    orderItems.push({
      product_id: product.id,
      product_name: product.name,
      quantity: item.quantity,
      price: product.price,
      subtotal
    });
  }

  // 创建订单
  const orderData = {
    customer_name,
    room_number,
    total_amount: totalAmount,
    notes,
    items: orderItems
  };

  const order = Order.create(orderData);

  res.status(201).json({
    success: true,
    data: order,
    message: 'Order created successfully'
  });
};

/**
 * @route   PUT /api/orders/:id/status
 * @desc    更新订单状态
 * @access  Admin
 */
exports.updateOrderStatus = (req, res) => {
  const { status } = req.body;

  const order = Order.updateStatus(req.params.id, status);

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  res.json({
    success: true,
    data: order,
    message: 'Order status updated successfully'
  });
};

/**
 * @route   PUT /api/orders/:id
 * @desc    更新订单信息
 * @access  Admin
 */
exports.updateOrder = (req, res) => {
  const order = Order.getById(req.params.id);

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  const updatedOrder = Order.update(req.params.id, req.body);

  res.json({
    success: true,
    data: updatedOrder,
    message: 'Order updated successfully'
  });
};

/**
 * @route   DELETE /api/orders/:id
 * @desc    取消订单
 * @access  Public/Admin
 */
exports.cancelOrder = (req, res) => {
  const order = Order.cancel(req.params.id);

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  res.json({
    success: true,
    data: order,
    message: 'Order cancelled successfully'
  });
};

/**
 * @route   GET /api/orders/statistics
 * @desc    获取订单统计
 * @access  Admin
 */
exports.getStatistics = (req, res) => {
  const { start_date, end_date } = req.query;

  const stats = Order.getStatistics({
    start_date,
    end_date
  });

  res.json({
    success: true,
    data: stats
  });
};
