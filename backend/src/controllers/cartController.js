const Product = require('../models/Product');

// 获取购物车
exports.getCart = async (req, res) => {
  try {
    // 模拟购物车数据，实际应用中应该从数据库获取
    const mockCartItems = [
      {
        product: {
          id: '1',
          name: '智能手机',
          price: 2999,
          image: 'https://via.placeholder.com/150'
        },
        quantity: 1
      },
      {
        product: {
          id: '2',
          name: '笔记本电脑',
          price: 5999,
          image: 'https://via.placeholder.com/150'
        },
        quantity: 1
      }
    ];
    
    const total = mockCartItems.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);
    
    res.json({
      items: mockCartItems,
      total: total
    });
  } catch (error) {
    res.status(500).json({ error: '获取购物车失败' });
  }
};

// 添加商品到购物车
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    // 模拟添加到购物车
    res.json({
      message: '商品已添加到购物车',
      productId,
      quantity
    });
  } catch (error) {
    res.status(500).json({ error: '添加到购物车失败' });
  }
};
