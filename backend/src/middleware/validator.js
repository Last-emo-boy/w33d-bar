/**
 * 请求验证中间件
 */

const { AppError } = require('./errorHandler');

/**
 * 验证商品数据（用于创建）
 */
const validateProduct = (req, res, next) => {
  const { name, category, price } = req.body;

  if (!name || !name.trim()) {
    throw new AppError('Product name is required', 400);
  }

  const validCategories = ['beer', 'wine', 'cocktail', 'drink', 'snack'];
  if (!category || !validCategories.includes(category)) {
    throw new AppError(`Category must be one of: ${validCategories.join(', ')}`, 400);
  }

  if (price === undefined || price === null || price < 0) {
    throw new AppError('Price must be a non-negative number', 400);
  }

  next();
};

/**
 * 验证商品数据（用于更新，允许部分字段）
 */
const validateProductUpdate = (req, res, next) => {
  const { name, category, price, stock } = req.body;

  if (name !== undefined && (!name || !name.trim())) {
    throw new AppError('Product name cannot be empty', 400);
  }

  const validCategories = ['beer', 'wine', 'cocktail', 'drink', 'snack'];
  if (category !== undefined && !validCategories.includes(category)) {
    throw new AppError(`Category must be one of: ${validCategories.join(', ')}`, 400);
  }

  if (price !== undefined && (price === null || price < 0)) {
    throw new AppError('Price must be a non-negative number', 400);
  }

  if (stock !== undefined && (stock === null || stock < 0 || !Number.isInteger(stock))) {
    throw new AppError('Stock must be a non-negative integer', 400);
  }

  next();
};

/**
 * 验证订单数据
 */
const validateOrder = (req, res, next) => {
  const { room_number, items } = req.body;

  if (!room_number || !room_number.trim()) {
    throw new AppError('Room number is required', 400);
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    throw new AppError('Order must contain at least one item', 400);
  }

  for (const item of items) {
    if (!item.product_id || !Number.isInteger(item.product_id)) {
      throw new AppError('Invalid product_id in order items', 400);
    }
    
    if (!item.quantity || !Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new AppError('Quantity must be a positive integer', 400);
    }
  }

  next();
};

/**
 * 验证订单状态
 */
const validateOrderStatus = (req, res, next) => {
  const { status } = req.body;

  const validStatuses = ['pending', 'preparing', 'completed', 'cancelled'];
  if (!status || !validStatuses.includes(status)) {
    throw new AppError(`Status must be one of: ${validStatuses.join(', ')}`, 400);
  }

  next();
};

/**
 * 验证 ID 参数
 */
const validateId = (paramName = 'id') => (req, res, next) => {
  const id = parseInt(req.params[paramName]);
  
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(`Invalid ${paramName}`, 400);
  }

  req.params[paramName] = id;
  next();
};

module.exports = {
  validateProduct,
  validateProductUpdate,
  validateOrder,
  validateOrderStatus,
  validateId
};
