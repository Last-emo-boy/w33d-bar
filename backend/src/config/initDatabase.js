#!/usr/bin/env node

/**
 * 数据库初始化脚本
 * 用法: npm run init-db
 */

require('dotenv').config();
const { initDatabase } = require('./database');

console.log('🚀 Starting database initialization...');

try {
  initDatabase();
  console.log('✅ Database initialization completed successfully!');
  process.exit(0);
} catch (error) {
  console.error('❌ Database initialization failed:', error);
  process.exit(1);
}
