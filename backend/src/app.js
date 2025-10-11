const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// 导入数据库配置（会自动初始化数据库）
require('./config/database');

// 导入中间件
const { notFound, errorHandler } = require('./middleware/errorHandler');

// 导入路由
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const adminRouter = require('./routes/admin');

// 创建 Express 应用
const app = express();

// CORS 配置
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(',')
      : ['http://localhost:5173', 'http://localhost:3000'];
    
    // 允许没有 origin 的请求（如 Postman、服务器端请求）
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
};

// 中间件
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务（商品图片等）
app.use('/images', express.static(path.join(__dirname, '../public/images')));

// API 路由
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/admin', adminRouter);

// 健康检查端点
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// 根路由
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to W33D Bar API',
    version: '0.1.0',
    endpoints: {
      products: '/api/products',
      orders: '/api/orders',
      health: '/health'
    }
  });
});

// 404 处理
app.use(notFound);

// 错误处理
app.use(errorHandler);

module.exports = app;
