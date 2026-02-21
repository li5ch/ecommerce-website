const express = require('express');
const productController = require('../controllers/productController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 公开路由
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// 需要认证的路由（管理员）
router.post('/', authMiddleware, (req, res) => {
  // 这里应该检查用户角色是否为管理员
  res.json({ message: '创建商品功能需要管理员权限' });
});

module.exports = router;
