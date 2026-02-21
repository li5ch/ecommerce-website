import React from 'react';
import ProductCard from '../components/ProductCard';

function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: '智能手机',
      description: '高性能智能手机，配备先进的处理器和摄像头',
      price: 2999,
      image: 'https://via.placeholder.com/150'
    },
    {
      id: 2,
      name: '笔记本电脑',
      description: '轻薄便携的笔记本电脑，适合办公和娱乐',
      price: 5999,
      image: 'https://via.placeholder.com/150'
    }
  ];

  return (
    <div>
      <h1 className="mb-4">欢迎来到我们的电商网站</h1>
      <h2>精选商品</h2>
      <div className="row">
        {featuredProducts.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
