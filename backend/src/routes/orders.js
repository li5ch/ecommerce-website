const express = require('express');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取用户订单
router.get('/', authMiddleware, orderController.getUserOrders);

// 创建订单
router.post('/', authMiddleware, orderController.createOrder);

module.exports = router;
