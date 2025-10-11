#!/usr/bin/env node

/**
 * W33D Bar Backend Server
 * Main entry point
 */

const app = require('./src/app');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

// 启动服务器
const server = app.listen(PORT, HOST, () => {
  console.log('\n🍺 W33D Bar Server Started');
  console.log('================================');
  console.log(`🚀 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Server running on: http://${HOST}:${PORT}`);
  console.log(`📡 API endpoint: http://${HOST}:${PORT}/api`);
  console.log(`❤️  Health check: http://${HOST}:${PORT}/health`);
  console.log('================================\n');
});

// 优雅退出处理
const gracefulShutdown = (signal) => {
  console.log(`\n${signal} received. Closing server gracefully...`);
  
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });

  // 强制退出超时
  setTimeout(() => {
    console.error('❌ Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// 未捕获异常处理
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});
