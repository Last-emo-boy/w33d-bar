# W33D Bar Backend API

后端 REST API 服务，基于 Node.js + Express + SQLite。

## 功能特性

- ✅ RESTful API 设计
- ✅ SQLite 数据库
- ✅ 商品管理（CRUD）
- ✅ 订单管理（创建、查询、状态更新）
- ✅ 库存管理
- ✅ 错误处理和验证
- ✅ CORS 支持
- ✅ 健康检查

## 快速开始

### 安装依赖
```bash
npm install
```

### 初始化数据库
```bash
npm run init-db
```

### 启动服务

#### 开发模式（支持热重载）
```bash
npm run dev
```

#### 生产模式
```bash
npm start
```

服务器默认运行在: http://localhost:3000

## API 文档

### 商品相关

#### 获取商品列表
```
GET /api/products
Query Parameters:
  - category: string (beer, wine, cocktail, drink, snack)
  - available: boolean
  - search: string
  - page: number (default: 1)
  - limit: number (default: 20, max: 100)
  - orderBy: string (default: created_at)
  - order: string (asc/desc, default: desc)
```

#### 获取单个商品
```
GET /api/products/:id
```

#### 创建商品
```
POST /api/products
Body: {
  "name": "商品名称",
  "category": "beer",
  "price": 10.00,
  "description": "描述",
  "image_url": "/images/product.jpg",
  "stock": 100,
  "is_available": true
}
```

#### 更新商品
```
PUT /api/products/:id
Body: (任意商品字段)
```

#### 删除商品
```
DELETE /api/products/:id
```

#### 获取商品分类
```
GET /api/products/categories
```

### 订单相关

#### 获取订单列表
```
GET /api/orders
Query Parameters:
  - status: string (pending, preparing, completed, cancelled)
  - room_number: string
  - start_date: string (ISO 8601)
  - end_date: string (ISO 8601)
  - page: number
  - limit: number
```

#### 获取单个订单
```
GET /api/orders/:id
```

#### 根据订单号查询
```
GET /api/orders/number/:orderNumber
```

#### 创建订单
```
POST /api/orders
Body: {
  "customer_name": "张三",
  "room_number": "302",
  "notes": "备注",
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    }
  ]
}
```

#### 更新订单状态
```
PUT /api/orders/:id/status
Body: {
  "status": "preparing"
}
```

#### 取消订单
```
DELETE /api/orders/:id
```

#### 获取订单统计
```
GET /api/orders/statistics
Query Parameters:
  - start_date: string
  - end_date: string
```

## 数据库结构

### products（商品表）
- id: 主键
- name: 商品名称
- category: 分类
- price: 价格
- description: 描述
- image_url: 图片URL
- stock: 库存
- is_available: 是否可用
- created_at: 创建时间
- updated_at: 更新时间

### orders（订单表）
- id: 主键
- order_number: 订单号
- customer_name: 顾客姓名
- room_number: 房间号
- total_amount: 总金额
- status: 状态
- notes: 备注
- created_at: 创建时间
- updated_at: 更新时间

### order_items（订单明细表）
- id: 主键
- order_id: 订单ID
- product_id: 商品ID
- product_name: 商品名称
- quantity: 数量
- price: 单价
- subtotal: 小计

## 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```env
NODE_ENV=development
PORT=3000
DATABASE_PATH=./database/bar.db
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
DEFAULT_PAGE_SIZE=20
MAX_PAGE_SIZE=100
```

## 项目结构

```
backend/
├── src/
│   ├── config/          # 配置文件
│   │   ├── database.js
│   │   └── initDatabase.js
│   ├── controllers/     # 控制器
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── models/          # 数据模型
│   │   ├── product.js
│   │   └── order.js
│   ├── routes/          # 路由
│   │   ├── products.js
│   │   └── orders.js
│   ├── middleware/      # 中间件
│   │   ├── errorHandler.js
│   │   └── validator.js
│   └── app.js           # Express 应用
├── database/            # 数据库文件
│   └── init.sql
├── public/              # 静态文件
│   └── images/
├── package.json
├── server.js            # 服务器入口
└── .env
```

## 技术栈

- **Node.js** - 运行时环境
- **Express** - Web 框架
- **better-sqlite3** - SQLite 数据库驱动
- **cors** - 跨域支持
- **dotenv** - 环境变量管理

## 开发工具

- **nodemon** - 开发热重载
- **eslint** - 代码检查

## License

[MITNC-1.0](../LICENSE)
