const express = require('express');
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取购物车
router.get('/', authMiddleware, cartController.getCart);

// 添加商品到购物车
router.post('/:productId', authMiddleware, cartController.addToCart);

module.exports = router;
