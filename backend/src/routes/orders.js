const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { validateOrder, validateOrderStatus, validateId } = require('../middleware/validator');
const { asyncHandler } = require('../middleware/errorHandler');

// 订单统计（需要放在 :id 路由之前）
router.get('/statistics', asyncHandler(orderController.getStatistics));

// 根据订单号查询（需要放在 :id 路由之前）
router.get('/number/:orderNumber', asyncHandler(orderController.getOrderByNumber));

// 订单 CRUD 路由
router.get('/', asyncHandler(orderController.getOrders));
router.get('/:id', validateId('id'), asyncHandler(orderController.getOrder));
router.post('/', validateOrder, asyncHandler(orderController.createOrder));
router.put('/:id', validateId('id'), asyncHandler(orderController.updateOrder));

// 更新订单状态
router.put('/:id/status', validateId('id'), validateOrderStatus, asyncHandler(orderController.updateOrderStatus));

// 取消订单
router.delete('/:id', validateId('id'), asyncHandler(orderController.cancelOrder));

module.exports = router;
