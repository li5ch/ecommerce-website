import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Checkout() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchCart = async () => {
      try {
        const response = await api.get('/cart');
        setCart(response.data.items);
        setTotal(response.data.total);
      } catch (error) {
        console.error('获取购物车失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/orders', {
        shippingAddress: formData
      });
      alert('订单创建成功！');
      navigate('/profile');
    } catch (error) {
      alert('订单创建失败，请重试');
    }
  };

  if (loading) {
    return <div>加载中...</div>;
  }

  if (cart.length === 0) {
    return (
      <Container className="mt-5">
        <h1 className="mb-4">购物车</h1>
        <p>购物车为空，请先添加商品。</p>
        <Button variant="primary" onClick={() => navigate('/products')}>
          去购物
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <h1 className="mb-4">结算</h1>
      <div className="row">
        <div className="col-md-8">
          <Card>
            <Card.Body>
              <h5 className="card-title">收货地址</h5>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>街道地址</Form.Label>
                  <Form.Control
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>城市</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>省份</Form.Label>
                  <Form.Control
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>邮编</Form.Label>
                  <Form.Control
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>国家</Form.Label>
                  <Form.Control
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Button type="submit" variant="primary">提交订单</Button>
              </Form>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-4">
          <Card>
            <Card.Body>
              <h5 className="card-title">订单摘要</h5>
              {cart.map(item => (
                <div key={item.product.id} className="d-flex justify-content-between mb-2">
                  <span>{item.product.name}</span>
                  <span>¥{item.product.price} x {item.quantity}</span>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between">
                <strong>总计:</strong>
                <strong>¥{total}</strong>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </Container>
  );
}

export default Checkout;
