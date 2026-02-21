const Order = require('../models/Order');

// 获取用户订单
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId })
      .populate('items.product', 'name price image')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: '获取订单失败' });
  }
};

// 创建订单
exports.createOrder = async (req, res) => {
  try {
    const { shippingAddress } = req.body;
    
    // 模拟订单数据
    const mockOrder = {
      _id: 'order_' + Date.now(),
      user: req.user.userId,
      items: [
        {
          product: { _id: '1', name: '智能手机', price: 2999 },
          quantity: 1,
          price: 2999
        }
      ],
      total: 2999,
      status: 'pending',
      paymentStatus: 'pending',
      shippingAddress,
      createdAt: new Date()
    };
    
    res.status(201).json(mockOrder);
  } catch (error) {
    res.status(500).json({ error: '创建订单失败' });
  }
};
