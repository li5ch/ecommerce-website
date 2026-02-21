# 电商网站项目

使用 Codex Orchestration 技能开发的完整电商网站。

## 项目结构

```
ecommerce-website/
├── frontend/          # React 前端应用
├── backend/           # Node.js 后端应用
├── database/          # 数据库配置
├── docker-compose.yml # Docker 编排配置
└── README.md         # 项目说明
```

## 技术栈

### 前端
- React 18
- React Router DOM 6
- Bootstrap 5
- Axios

### 后端
- Node.js
- Express.js
- MongoDB
- JWT 认证
- Stripe 支付

### 部署
- Docker
- Docker Compose

## 快速开始

### 1. 安装依赖

```bash
# 前端依赖
cd frontend
npm install

# 后端依赖
cd ../backend
npm install
```

### 2. 启动开发服务器

```bash
# 启动后端
cd backend
npm run dev

# 启动前端（在新终端中）
cd ../frontend
npm start
```

### 3. 访问应用

- 前端: http://localhost:3000
- 后端 API: http://localhost:5000

## 功能特性

- 用户注册和登录
- 商品展示和搜索
- 购物车功能
- 订单管理
- 支付集成（Stripe）
- 响应式设计

## API 文档

### 用户认证
- POST /api/auth/register - 用户注册
- POST /api/auth/login - 用户登录
- GET /api/auth/me - 获取当前用户信息

### 商品管理
- GET /api/products - 获取所有商品
- GET /api/products/:id - 获取单个商品
- POST /api/products - 创建商品（需要管理员权限）

### 购物车
- GET /api/cart - 获取购物车
- POST /api/cart/:productId - 添加商品到购物车
- PUT /api/cart/:productId - 更新购物车商品数量
- DELETE /api/cart/:productId - 从购物车删除商品

### 订单
- GET /api/orders - 获取用户订单
- POST /api/orders - 创建订单

## 开发环境配置

### 后端环境变量
创建 `backend/.env` 文件：

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=your-stripe-secret-key
```

### 前端环境变量
创建 `frontend/.env` 文件：

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key
```

## 部署

### 使用 Docker Compose

```bash
docker-compose up -d
```

### 手动部署

1. 构建前端
```bash
cd frontend
npm run build
```

2. 构建后端
```bash
cd backend
npm start
```

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT License
