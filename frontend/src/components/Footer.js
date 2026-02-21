import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>电商网站</h5>
            <p>提供优质的商品和服务</p>
          </div>
          <div className="col-md-6">
            <h5>联系我们</h5>
            <p>邮箱: contact@example.com</p>
            <p>电话: 123-456-7890</p>
          </div>
        </div>
        <hr className="bg-light" />
        <div className="text-center">
          <p>&copy; 2024 电商网站. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
