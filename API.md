# API 文档

## 基础信息

- 基础 URL: `http://localhost:5000/api`
- 数据格式: JSON
- 认证方式: Bearer Token

## 认证端点

### 用户注册
```
POST /auth/register
```

**请求体:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

**响应:**
```json
{
  "message": "注册成功",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "username": "string",
    "email": "string",
    "role": "user"
  }
}
```

### 用户登录
```
POST /auth/login
```

**请求体:**
```json
{
  "username": "string",
  "password": "string"
}
```

**响应:**
```json
{
  "message": "登录成功",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "username": "string",
    "email": "string",
    "role": "user"
  }
}
```

### 获取当前用户信息
```
GET /auth/me
```

**请求头:**
```
Authorization: Bearer <token>
```

**响应:**
```json
{
  "user": {
    "id": "user_id",
    "username": "string",
    "email": "string",
    "role": "user"
  }
}
```

## 商品端点

### 获取所有商品
```
GET /products
```

**响应:**
```json
[
  {
    "id": "product_id",
    "name": "string",
    "description": "string",
    "price": "number",
    "category": "string",
    "image": "string",
    "stock": "number"
  }
]
```

### 获取单个商品
```
GET /products/:id
```

**响应:**
```json
{
  "id": "product_id",
  "name": "string",
  "description": "string",
  "price": "number",
  "category": "string",
  "image": "string",
  "stock": "number"
}
```

### 创建商品
```
POST /products
```

**请求头:**
```
Authorization: Bearer <token>
```

**请求体:**
```json
{
  "name": "string",
  "description": "string",
  "price": "number",
  "category": "string",
  "image": "string",
  "stock": "number"
}
```

## 购物车端点

### 获取购物车
```
GET /cart
```

**请求头:**
```
Authorization: Bearer <token>
```

**响应:**
```json
{
  "items": [
    {
      "product": {
        "id": "product_id",
        "name": "string",
        "price": "number",
        "image": "string"
      },
      "quantity": "number"
    }
  ],
  "total": "number"
}
```

### 添加商品到购物车
```
POST /cart/:productId
```

**请求头:**
```
Authorization: Bearer <token>
```

**请求体:**
```json
{
  "quantity": "number"
}
```

## 订单端点

### 获取用户订单
```
GET /orders
```

**请求头:**
```
Authorization: Bearer <token>
```

**响应:**
```json
[
  {
    "id": "order_id",
    "total": "number",
    "status": "string",
    "paymentStatus": "string",
    "items": [
      {
        "product": {
          "id": "product_id",
          "name": "string",
          "price": "number"
        },
        "quantity": "number"
      }
    ],
    "createdAt": "timestamp"
  }
]
```

### 创建订单
```
POST /orders
```

**请求头:**
```
Authorization: Bearer <token>
```

**请求体:**
```json
{
  "shippingAddress": {
    "street": "string",
    "city": "string",
    "state": "string",
    "zipCode": "string",
    "country": "string"
  }
}
```

## 错误响应

所有错误响应都遵循以下格式：

```json
{
  "error": "错误信息"
}
```

常见错误码：
- 400: 请求参数错误
- 401: 未认证
- 403: 权限不足
- 404: 资源不存在
- 500: 服务器内部错误
