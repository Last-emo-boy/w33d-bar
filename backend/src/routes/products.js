const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { validateProduct, validateProductUpdate, validateId } = require('../middleware/validator');
const { asyncHandler } = require('../middleware/errorHandler');

// 获取商品分类（需要放在 :id 路由之前）
router.get('/categories', asyncHandler(productController.getCategories));

// 商品 CRUD 路由
router.get('/', asyncHandler(productController.getProducts));
router.get('/:id', validateId('id'), asyncHandler(productController.getProduct));
router.post('/', validateProduct, asyncHandler(productController.createProduct));
router.put('/:id', validateId('id'), validateProductUpdate, asyncHandler(productController.updateProduct));
router.delete('/:id', validateId('id'), asyncHandler(productController.deleteProduct));

// 更新库存
router.patch('/:id/stock', validateId('id'), asyncHandler(productController.updateStock));

module.exports = router;
