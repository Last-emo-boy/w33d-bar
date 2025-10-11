const Product = require('../models/product');
const { AppError } = require('../middleware/errorHandler');

/**
 * Product Controller - 商品控制器
 */

/**
 * @route   GET /api/products
 * @desc    获取商品列表
 * @access  Public
 */
exports.getProducts = (req, res) => {
  const {
    category,
    available,
    search,
    page = 1,
    limit = 20,
    orderBy = 'created_at',
    order = 'desc'
  } = req.query;

  const filters = {
    category,
    available: available !== undefined ? available === 'true' : undefined,
    search,
    orderBy,
    order,
    limit: Math.min(parseInt(limit), 100),
    offset: (parseInt(page) - 1) * parseInt(limit)
  };

  const products = Product.getAll(filters);
  const total = Product.getCount(filters);

  res.json({
    success: true,
    data: {
      products,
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
 * @route   GET /api/products/:id
 * @desc    获取单个商品
 * @access  Public
 */
exports.getProduct = (req, res) => {
  const product = Product.getById(req.params.id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  res.json({
    success: true,
    data: product
  });
};

/**
 * @route   POST /api/products
 * @desc    创建商品
 * @access  Admin
 */
exports.createProduct = (req, res) => {
  const product = Product.create(req.body);

  res.status(201).json({
    success: true,
    data: product,
    message: 'Product created successfully'
  });
};

/**
 * @route   PUT /api/products/:id
 * @desc    更新商品
 * @access  Admin
 */
exports.updateProduct = (req, res) => {
  const product = Product.getById(req.params.id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const updatedProduct = Product.update(req.params.id, req.body);

  res.json({
    success: true,
    data: updatedProduct,
    message: 'Product updated successfully'
  });
};

/**
 * @route   DELETE /api/products/:id
 * @desc    删除商品
 * @access  Admin
 */
exports.deleteProduct = (req, res) => {
  const product = Product.getById(req.params.id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  Product.delete(req.params.id);

  res.json({
    success: true,
    message: 'Product deleted successfully'
  });
};

/**
 * @route   GET /api/products/categories
 * @desc    获取商品分类列表
 * @access  Public
 */
exports.getCategories = (req, res) => {
  const categories = Product.getCategories();

  res.json({
    success: true,
    data: categories
  });
};

/**
 * @route   PATCH /api/products/:id/stock
 * @desc    更新商品库存
 * @access  Admin
 */
exports.updateStock = (req, res) => {
  const { quantity } = req.body;

  if (quantity === undefined || !Number.isInteger(quantity)) {
    throw new AppError('Quantity must be an integer', 400);
  }

  const product = Product.getById(req.params.id);

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  Product.updateStock(req.params.id, quantity);
  const updatedProduct = Product.getById(req.params.id);

  res.json({
    success: true,
    data: updatedProduct,
    message: 'Stock updated successfully'
  });
};
