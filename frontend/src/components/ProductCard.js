import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Card className="mb-3">
      <Card.Img variant="top" src={product.image} />
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text className="text-primary">¥{product.price}</Card.Text>
        <div className="d-flex justify-content-between">
          <Button variant="primary">加入购物车</Button>
          <Button as={Link} to={`/products/${product.id}`} variant="outline-primary">
            查看详情
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
